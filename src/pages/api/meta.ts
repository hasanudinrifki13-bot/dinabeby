import { initDb } from '../../lib/db';
import { getAppMeta, saveAppMeta } from '../../lib/api';

export async function GET() {
  try {
    await initDb();
    const meta = await getAppMeta();
    return new Response(JSON.stringify(meta), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal memuat metadata' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function POST({ request }: { request: Request }) {
  try {
    const body = await request.json();
    await saveAppMeta(body);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menyimpan metadata' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}