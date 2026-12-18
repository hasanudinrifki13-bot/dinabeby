import { initDb } from '../../lib/db';

export async function GET() {
  try {
    await initDb();
    return new Response(JSON.stringify({ status: 'ok', database: 'turso' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ status: 'error', database: 'turso' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}