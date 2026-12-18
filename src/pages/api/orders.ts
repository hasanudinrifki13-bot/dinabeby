import { initDb } from '../../lib/db';
import { getOrders, saveOrder, deleteOrder } from '../../lib/api';

export async function GET({ url }: { url: URL }) {
  try {
    await initDb();
    const monthKey = url.searchParams.get('monthKey');
    const orders = await getOrders(monthKey || undefined);
    return new Response(JSON.stringify(orders), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal memuat orderan' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function POST({ request }: { request: Request }) {
  try {
    await initDb();
    const body = await request.json();
    await saveOrder(body);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menyimpan orderan' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function DELETE({ request }: { request: Request }) {
  try {
    await initDb();
    const { id } = await request.json();
    await deleteOrder(id);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menghapus orderan' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}