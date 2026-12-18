import { initDb } from '../../lib/db';
import { getPerformaRecords, savePerformaRecord, deletePerformaRecord } from '../../lib/api';

export async function GET({ url }: { url: URL }) {
  try {
    await initDb();
    const monthKey = url.searchParams.get('monthKey');
    const records = await getPerformaRecords(monthKey || undefined);
    return new Response(JSON.stringify(records), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal memuat performa' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function POST({ request }: { request: Request }) {
  try {
    await initDb();
    const body = await request.json();
    await savePerformaRecord(body);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menyimpan performa' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function DELETE({ request }: { request: Request }) {
  try {
    await initDb();
    const { id } = await request.json();
    await deletePerformaRecord(id);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menghapus performa' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}