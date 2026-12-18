import type { APIRoute } from 'astro';
import { createClient } from '@libsql/client/web';

export const prerender = false;

function getTursoClient(locals: App.Locals) {
  const runtimeEnv = (locals as { runtime?: { env?: Record<string, string | undefined> } })?.runtime?.env;
  const url =
    runtimeEnv?.PUBLIC_TURSO_URL ||
    import.meta.env.PUBLIC_TURSO_URL ||
    process.env.PUBLIC_TURSO_URL ||
    '';
  const authToken =
    runtimeEnv?.TURSO_AUTH_TOKEN ||
    import.meta.env.TURSO_AUTH_TOKEN ||
    process.env.TURSO_AUTH_TOKEN ||
    undefined;

  if (!url) {
    throw new Error('PUBLIC_TURSO_URL belum dikonfigurasi.');
  }
  return createClient({ url, authToken });
}

async function ensureTable(client: ReturnType<typeof createClient>) {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS dinarbaby_kv (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);
}

export const GET: APIRoute = async ({ locals }) => {
  try {
    const client = getTursoClient(locals);
    await ensureTable(client);
    const res = await client.execute('SELECT key, value, updated_at FROM dinarbaby_kv');
    const data: Record<string, string> = {};
    for (const row of res.rows) {
      if (typeof row.key === 'string' && typeof row.value === 'string') {
        data[row.key] = row.value;
      }
    }
    return new Response(JSON.stringify({ ok: true, data }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal membaca Turso';
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = (await request.json()) as {
      key?: string;
      value?: string;
      batch?: Record<string, string>;
    };
    const client = getTursoClient(locals);
    await ensureTable(client);
    const nowIso = new Date().toISOString();

    if (body.batch && typeof body.batch === 'object') {
      const entries = Object.entries(body.batch).filter(
        ([k, v]) => typeof k === 'string' && typeof v === 'string'
      );
      if (entries.length > 0) {
        await client.batch(
          entries.map(([key, value]) => ({
            sql: `INSERT INTO dinarbaby_kv (key, value, updated_at)
                  VALUES (?, ?, ?)
                  ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
            args: [key, value, nowIso],
          })),
          'write'
        );
      }
    } else if (typeof body.key === 'string' && typeof body.value === 'string') {
      await client.execute({
        sql: `INSERT INTO dinarbaby_kv (key, value, updated_at)
              VALUES (?, ?, ?)
              ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
        args: [body.key, body.value, nowIso],
      });
    } else {
      return new Response(JSON.stringify({ ok: false, error: 'Payload tidak valid' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, updatedAt: nowIso }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyimpan ke Turso';
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
