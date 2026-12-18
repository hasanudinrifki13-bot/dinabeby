import { initDb } from '../../lib/db';
import {
  getOrCreateKasPeriod,
  saveKasPeriod,
  getKasTransactions,
  saveKasTransaction,
  deleteKasTransaction,
} from '../../lib/api';

export async function GET({ url }: { url: URL }) {
  try {
    await initDb();
    const periodKey = url.searchParams.get('periodKey');
    const periodId = url.searchParams.get('periodId');

    if (periodId) {
      const txs = await getKasTransactions(periodId);
      return new Response(JSON.stringify(txs), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (periodKey) {
      const period = await getOrCreateKasPeriod(periodKey);
      return new Response(JSON.stringify(period), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Missing periodKey or periodId' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal memuat data kas' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function POST({ request }: { request: Request }) {
  try {
    await initDb();
    const body = await request.json();
    const { action, periodKey, period, transaction } = body;

    if (action === 'getOrCreatePeriod' && periodKey) {
      const p = await getOrCreateKasPeriod(periodKey);
      return new Response(JSON.stringify(p), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'savePeriod' && periodKey && period) {
      await saveKasPeriod({ ...period, periodKey });
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'saveTransaction' && transaction) {
      await saveKasTransaction(transaction);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menyimpan data kas' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function DELETE({ request }: { request: Request }) {
  try {
    await initDb();
    const { id } = await request.json();
    await deleteKasTransaction(id);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menghapus transaksi kas' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}