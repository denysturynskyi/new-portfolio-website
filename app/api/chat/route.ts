import type Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT } from './knowledge';

/* "Ask AI" chat (Figma 952:19842). The browser sends the question and the earlier turns; Claude
   answers only from knowledge.ts. The key lives in the ANTHROPIC_API_KEY environment variable
   (Vercel project settings), never in the client. CHAT_MODEL can switch the model. */

const env = (name: string) => (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.[name];

const MODEL = env('CHAT_MODEL') || 'claude-haiku-5-5';
const QUESTIONS_PER_DAY = 5; // per visitor IP, the same limit the page shows
const DAILY_TOTAL = 400; // per server instance, a guard against abuse
const MAX_QUESTION = 300;
const MAX_TURNS = 4;
const DAY = 24 * 60 * 60 * 1000;

type Turn = { q: string; a: string };
type Reply = { answer: string; source: string; unknown: boolean; left?: number };

const FALLBACK: Reply = { answer: '', source: '', unknown: true };

/* In-memory limits. Each serverless instance keeps its own counts, so this is a soft limit. */
const hits = new Map<string, { n: number; reset: number }>();
let total = { n: 0, reset: Date.now() + DAY };

function take(ip: string): number | null {
  const now = Date.now();
  if (now > total.reset) total = { n: 0, reset: now + DAY };
  if (hits.size > 5000) for (const [k, v] of hits) if (now > v.reset) hits.delete(k);
  const h = hits.get(ip);
  const entry = !h || now > h.reset ? { n: 0, reset: now + DAY } : h;
  if (entry.n >= QUESTIONS_PER_DAY || total.n >= DAILY_TOTAL) return null;
  entry.n += 1;
  total.n += 1;
  hits.set(ip, entry);
  return QUESTIONS_PER_DAY - entry.n;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const clean = (s: unknown, max: number) => (typeof s === 'string' ? s.replace(/\s+/g, ' ').trim().slice(0, max) : '');

const SCHEMA = {
  type: 'object',
  properties: {
    answer: { type: 'string' },
    source: { type: 'string' },
    unknown: { type: 'boolean' },
  },
  required: ['answer', 'source', 'unknown'],
  additionalProperties: false,
};

export async function POST(request: Request) {
  let body: { question?: unknown; history?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }
  const question = clean(body.question, MAX_QUESTION);
  if (!question) return json({ error: 'bad_request' }, 400);
  const history: Turn[] = Array.isArray(body.history)
    ? body.history
        .slice(-MAX_TURNS)
        .map((t: { q?: unknown; a?: unknown }) => ({ q: clean(t?.q, MAX_QUESTION), a: clean(t?.a, 600) }))
        .filter((t) => t.q && t.a)
    : [];

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  const left = take(ip);
  if (left === null) return json({ error: 'limit' }, 429);

  const apiKey = env('ANTHROPIC_API_KEY');
  if (!apiKey) return json({ ...FALLBACK, left });

  // Loaded lazily: imported at the top, the bundled SDK fails to start in the Vercel (Nitro) build.
  const { default: AnthropicSDK } = await import('@anthropic-ai/sdk');
  const client = new AnthropicSDK({ apiKey, maxRetries: 1, timeout: 30_000 });
  const messages: Anthropic.Beta.BetaMessageParam[] = [
    ...history.flatMap((t) => [
      { role: 'user' as const, content: t.q },
      { role: 'assistant' as const, content: t.a },
    ]),
    { role: 'user', content: question },
  ];

  try {
    const isHaiku = MODEL.includes('haiku');
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 1500,
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      messages,
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      // Server-side fallback: if a safety classifier declines, the API retries on another model.
      ...(isHaiku ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }),
    });
    if (response.stop_reason === 'refusal' || response.stop_reason === 'max_tokens') return json({ ...FALLBACK, left });
    const text = response.content.find((b) => b.type === 'text');
    if (!text || text.type !== 'text') return json({ ...FALLBACK, left });
    const parsed = JSON.parse(text.text) as Reply;
    const answer = clean(parsed.answer, 600);
    if (parsed.unknown || !answer) return json({ ...FALLBACK, left });
    return json({ answer, source: clean(parsed.source, 60) || 'About', unknown: false, left });
  } catch (error) {
    if (error instanceof AnthropicSDK.APIError) console.error('chat: api error', error.status, error.message);
    else console.error('chat: error', error);
    return json({ ...FALLBACK, left });
  }
}

/* TEMPORARY: lets the preview be tested with a plain GET (?q=...). Remove before merging. */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get('q') || '';
  return POST(new Request(request.url, { method: 'POST', headers: request.headers, body: JSON.stringify({ question: q }) }));
}
