export type PageRoute =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'contact';

export const PAGE_ROUTES: PageRoute[] = [
  'about',
  'experience',
  'projects',
  'skills',
  'certifications',
  'contact',
];

export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').replace(/^#/, '').trim().toLowerCase();
  if (cleaned === '' || cleaned === 'top' || cleaned === 'home' || cleaned === 'about') {
    return 'about';
  }
  if (PAGE_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return 'about';
}

export function routeToHash(route: PageRoute): string {
  return route === 'about' ? '#/' : `#/${route}`;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export function sanitizeChatHistory(input: unknown): {
  valid: boolean;
  messages: ChatMessage[];
  error?: string;
} {
  if (!Array.isArray(input) || input.length === 0) {
    return { valid: false, messages: [], error: 'Please enter a message for Pengu.' };
  }

  const trimmedSlice = input.slice(-16);
  const messages: ChatMessage[] = [];

  for (const item of trimmedSlice) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    const record = item as { role?: unknown; text?: unknown };
    if (record.role !== 'user' && record.role !== 'model') {
      continue;
    }
    if (typeof record.text !== 'string') {
      continue;
    }
    const text = record.text.trim();
    if (!text) {
      continue;
    }
    if (text.length > 2000) {
      return {
        valid: false,
        messages: [],
        error: 'Message is too long. Please keep it under 2,000 characters.',
      };
    }
    messages.push({ role: record.role, text });
  }

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return { valid: false, messages: [], error: 'Please send a user message first.' };
  }

  return { valid: true, messages };
}
