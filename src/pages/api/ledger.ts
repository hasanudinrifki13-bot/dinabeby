import { initDb } from '../../lib/db';
import {
  getLedgerPeriod,
  getOrCreateLedgerPeriod,
  saveLedgerPeriod,
  getLedgerTransactions,
  saveLedgerTransaction,
  deleteLedgerTransaction,
} from '../../lib/api';

type Module = 'cair' | 'kel';

export async function GET({ url }: { url: URL }) {
  try {
    await initDb();
    const module = (url.searchParams.get('module') as Module) || 'cair';
    const periodKey = url.searchParams.get('periodKey');
    const periodId = url.searchParams.get('periodId');

    if (periodId) {
      const txs = await getLedgerTransactions(periodId);
      return new Response(JSON.stringify(txs), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (periodKey) {
      const period = await getLedgerPeriod(module, periodKey);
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
    return new Response(JSON.stringify({ error: 'Gagal memuat data ledger' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function POST({ request }: { request: Request }) {
  try {
    await initDb();
    const body = await request.json();
    const { action, module, periodKey, period, transaction } = body;

    if (action === 'getOrCreatePeriod' && module && periodKey) {
      const p = await getOrCreateLedgerPeriod(module, periodKey);
      return new Response(JSON.stringify(p), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'savePeriod' && module && periodKey && period) {
      await saveLedgerPeriod({ ...period, module, periodKey });
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'saveTransaction' && transaction) {
      await saveLedgerTransaction(transaction);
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
    return new Response(JSON.stringify({ error: 'Gagal menyimpan data ledger' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function DELETE({ request }: { request: Request }) {
  try {
    await initDb();
    const { id } = await request.json();
    await deleteLedgerTransaction(id);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Gagal menghapus transaksi' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}