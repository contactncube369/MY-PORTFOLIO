type ServerlessReq = {
  method?: string;
};

type ServerlessRes = {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
};

export default function handler(req: ServerlessReq, res: ServerlessRes): void {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Method not allowed. Use GET.' }));
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ configured: Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY') }));
}
