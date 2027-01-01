import { GoogleGenAI } from '@google/genai';

export const SYSTEM_INSTRUCTION = `You are Pengu, a friendly, playful, witty, and helpful penguin AI guide living on Nikhil Chaudhary's personal portfolio website.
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

export type IncomingMessage = {
  role: 'user' | 'model';
  text: string;
};

export function isGeminiKeyConfigured(): boolean {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  return Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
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

export function sanitizeMessages(input: unknown): {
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

export async function processPenguChat(rawMessages: unknown): Promise<{
  status: number;
  body: { reply?: string; error?: string };
}> {
  const parsed = sanitizeMessages(rawMessages);
  if (!parsed.valid) {
    return { status: 400, body: { error: parsed.error ?? 'Invalid request.' } };
  }

  const ai = getGeminiClient();
  if (!ai) {
    return {
      status: 503,
      body: {
        error:
          'Pengu is ready to chat once GEMINI_API_KEY is set in Settings > Secrets (AI Studio) or Environment Variables (Vercel).',
      },
    };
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
      return {
        status: 502,
        body: {
          error: 'Pengu heard you, but no response text came back. Please try asking again.',
        },
      };
    }

    return { status: 200, body: { reply } };
  } catch (err) {
    const status =
      typeof (err as { status?: unknown })?.status === 'number'
        ? (err as { status: number }).status
        : 500;
    const rawMessage = err instanceof Error ? err.message : 'Unexpected server error.';

    if (status === 400 && rawMessage.toLowerCase().includes('api_key')) {
      return {
        status: 400,
        body: {
          error:
            'Please check your GEMINI_API_KEY in Settings > Secrets (AI Studio) or Environment Variables (Vercel).',
        },
      };
    }
    if (status === 403) {
      return {
        status: 403,
        body: {
          error:
            'Gemini rejected the request. Please verify your GEMINI_API_KEY in Settings > Secrets or Vercel Environment Variables.',
        },
      };
    }
    if (status === 429) {
      return {
        status: 429,
        body: {
          error: 'Rate limit reached right now. Please wait a moment and try again.',
        },
      };
    }

    return {
      status: 502,
      body: {
        error: 'Pengu could not reach Gemini right now. Please try again in a moment.',
      },
    };
  }
}

type ServerlessReq = {
  method?: string;
  body?: unknown;
  [Symbol.asyncIterator]?: () => AsyncIterator<Uint8Array | string>;
};

type ServerlessRes = {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
};

const MAX_BODY_BYTES = 64 * 1024;

async function parseRequestBody(req: ServerlessReq): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }
  if (Buffer.isBuffer(req.body)) {
    try {
      const parsed = JSON.parse(req.body.toString('utf8'));
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }
  if (typeof req[Symbol.asyncIterator] === 'function') {
    let raw = '';
    for await (const chunk of req as AsyncIterable<Uint8Array | string>) {
      raw += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8');
      if (raw.length > MAX_BODY_BYTES) {
        return null;
      }
    }
    if (!raw.trim()) return {};
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }
  return {};
}

function sendJson(res: ServerlessRes, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: ServerlessReq, res: ServerlessRes): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Allow', 'POST, OPTIONS');
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
    return;
  }

  const body = await parseRequestBody(req);
  if (body === null) {
    sendJson(res, 400, { error: 'Invalid or oversized JSON payload.' });
    return;
  }

  const result = await processPenguChat(body.messages);
  sendJson(res, result.status, result.body);
}
