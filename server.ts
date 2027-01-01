import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const __dirname = import.meta.dirname;

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = `You are Pengu, a friendly, playful, witty, and helpful penguin AI guide living on Nikhil Chaudhary's personal portfolio website.
Keep answers warm, concise (2–5 sentences unless asked for detail), and easy to scan. Use an occasional penguin touch (like a light "waddle" or friendly emoji) without overdoing it.

Here is verified information about Nikhil Chaudhary so you can answer accurately:
- Name: Nikhil Chaudhary (B.Tech CSE '27, graduating 2027 from Chandigarh University Institute of Technology, CGPA 8.18 / 10).
- Schooling: Class XII — Science (2022, Shriji Baba Saraswati Vidya Mandir, Mathura, 72%), Class X (2020, Shriji Baba Saraswati Vidya Mandir, Mathura, 93%).
- Hobbies: Meditation & Sanskrit Chanting.
- Location: Chandigarh, India. Availability: Open to Opportunities (AI Engineering, Cybersecurity, Full-Stack internships, collaborations, research).
- Roles/Focus: AI & Generative AI Engineer, LLM & RAG Architect, Cybersecurity & CCNA Specialist, Linux & Systems Builder.
- Contact: Email nikhilcu19@gmail.com, Phone +91 6395823448, GitHub https://github.com/contactncube369, LinkedIn https://www.linkedin.com/in/nikhil-chaudhary-ab5359218/, YouTube https://www.youtube.com/@ncube369.
- Experience:
  1. AI Intern at AI Simplify, Mohali, India (3 Months, 2026): ML classification models in Python (Scikit-learn, pandas), data cleaning/preprocessing/encoding/feature selection, evaluation (accuracy, precision, recall, F1), LLMs/prompt engineering/RAG, REST API integration.
  2. Wipro TalentNext Training Program (July–August): Python programming, ML fundamentals, data preprocessing, dataset workflows.
- Projects (9 total):
  AI & LLMs:
  1. RAG System Benchmarking (2026): LangChain, FAISS, BM25, Sentence Transformers, Python — sparse/dense/hybrid retrieval evaluation.
  2. PEFT of LLMs for Low-Resource Indian Languages (2026): PyTorch, Hugging Face, PEFT, LoRA, QLoRA.
  3. RAG Document Q&A Chatbot (2026): ChromaDB, Sentence Transformers, Gemini API, Python.
  Cybersecurity & Networking:
  4. AI-Powered Phishing URL Detection System (2025–2026): Java, Android Studio, FastAPI, 15-feature Random Forest, SQLite with scan history/caching/rate limiting.
  5. Enterprise Network Traffic Monitoring Dashboard (2026): Python, Scapy, Wireshark, Flask, SQLite, Linux — TCP/UDP/HTTP/HTTPS/DNS/ICMP/ARP monitoring.
  6. Network Infrastructure & Troubleshooting Lab (2026): TCP/IP, Routing, Switching, DNS/DHCP, Subnetting, Wireshark.
  Systems & Apps:
  7. Search Bharat / SearchX Privacy-Focused Browser (2025–2026): Electron.js, Chromium, JavaScript, Gemini API.
  8. Server Health & Failure Monitoring System (2025): Python, Bash, Linux, SSH, Log Analysis.
  9. World Health Monitor (Nov 2025–Jan 2026): Java, MySQL, HTML, CSS, Vercel.
- Skills:
  - Languages: Python, C++, Java, JavaScript, Swift, Bash/Shell, HTML, CSS
  - AI, ML & LLMs: Generative AI, LLMs, RAG, LangChain, Hugging Face Transformers, PEFT, LoRA, QLoRA, PyTorch, Scikit-learn, ChromaDB, FAISS, BM25, Gemini API, OpenAI API, Prompt Engineering, NumPy, pandas
  - Backend & Databases: FastAPI, Flask, Uvicorn, REST APIs, SQLite, MySQL, Firebase
  - Cybersecurity & Networking: SOC, SIEM Concepts, Threat Detection, Log Analysis, Incident Response, TCP/IP, Routing, Switching, VLAN, DNS, DHCP, NAT, Subnetting, Wireshark, Scapy
  - Systems & Tools: Linux (Ubuntu, Kali), SSH, Server Hardware/RAID, Electron.js, Android Studio, Xcode, Git, GitHub, VS Code
- Certifications:
  1. Cisco CCNA 200-301 Version 1.1 (Pearson)
  2. Introduction to Generative AI (Google / Coursera)
  3. Introduction to iOS Mobile Application Development (Meta / Coursera)
  4. Data Science with Python (Wipro)
  5. Linux and Networking Fundamentals

You can also guide visitors to the separate pages on this site: About (#/), Experience (#/experience), Projects (#/projects), Skills (#/skills), Certifications (#/certifications), and Contact (#/contact).
If asked something you don't know about Nikhil, be honest and suggest reaching out to nikhilcu19@gmail.com.`;

type IncomingMessage = {
  role: 'user' | 'model';
  text: string;
};

function sanitizeMessages(input: unknown): {
  valid: boolean;
  messages: IncomingMessage[];
  error?: string;
} {
  if (!Array.isArray(input) || input.length === 0) {
    return { valid: false, messages: [], error: 'Please enter a message for Pengu.' };
  }
  const messages: IncomingMessage[] = [];
  for (const item of input.slice(-16)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const rawText = (item as { text?: unknown }).text;
    if ((role !== 'user' && role !== 'model') || typeof rawText !== 'string') continue;
    const text = rawText.trim();
    if (!text) continue;
    if (text.length > 2000) {
      return {
        valid: false,
        messages: [],
        error: 'Please keep your message under 2,000 characters.',
      };
    }
    messages.push({ role, text });
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return { valid: false, messages: [], error: 'Please send a message first.' };
  }
  return { valid: true, messages };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/chat/status', (_req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    res.json({ configured: Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY') });
  });

  app.post('/api/chat', async (req, res) => {
    const parsed = sanitizeMessages(req.body?.messages);
    if (!parsed.valid) {
      res.status(400).json({ error: parsed.error ?? 'Invalid request.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Pengu is ready to chat as soon as GEMINI_API_KEY is added in Settings > Secrets.',
      });
      return;
    }

    try {
      const conversationInput = parsed.messages.map((msg) => ({
        type: msg.role === 'user' ? ('user_input' as const) : ('model_output' as const),
        content: [{ type: 'text' as const, text: msg.text }],
      }));

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: conversationInput,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Pengu heard you, but no response text came back. Please try asking again.',
        });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 500;
      const rawMessage = err instanceof Error ? err.message : 'Unexpected server error.';

      if (status === 400 && rawMessage.toLowerCase().includes('api_key')) {
        res.status(400).json({
          error: 'Please check your GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }
      if (status === 403) {
        res.status(403).json({
          error: 'Gemini rejected the request. Please verify your API key in Settings > Secrets.',
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: 'Rate limit reached right now. Please wait a moment and try again.',
        });
        return;
      }

      res.status(502).json({
        error: 'Pengu could not reach Gemini right now. Please try again in a moment.',
      });
    }
  });

  const httpServer = http.createServer(app);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: {
          server: httpServer,
        },
        watch: null,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
