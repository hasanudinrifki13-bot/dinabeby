import { exec, query } from './db';
import { pad2, getMonthKey, safeNum } from './utils';

/* ========================================================================
   Utility helpers
   ======================================================================== */

function genId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowMs(): number {
  return Date.now();
}

/* ========================================================================
   App meta (active tab, user, year, month)
   ======================================================================== */

export interface AppMeta {
  activeTab: string;
  userName: string;
  year: number;
  month: number;
}

export async function getAppMeta(): Promise<AppMeta> {
  const rows = await query('SELECT key, value FROM app_meta');
  const meta: Record<string, string> = {};
  for (const r of rows) meta[r.key] = r.value;
  return {
    activeTab: meta.activeTab || 'performa',
    userName: meta.userName || '',
    year: meta.year ? Number(meta.year) : new Date().getFullYear(),
    month: meta.month ? Number(meta.month) : new Date().getMonth() + 1,
  };
}

export async function saveAppMeta(meta: Partial<AppMeta>): Promise<void> {
  for (const [key, value] of Object.entries(meta)) {
    await exec(
      'INSERT INTO app_meta(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value',
      [key, String(value)]
    );
  }
}

/* ========================================================================
   Performa records
   ======================================================================== */

export interface PerformaRecord {
  id: string;
  monthKey: string;
  date: string;
  klik: number | null;
  pesanan: number | null;
  komisi: number | null;
  createdAt: number;
}

export async function getPerformaRecords(monthKey?: string): Promise<PerformaRecord[]> {
  if (monthKey) {
    const rows = await query(
      'SELECT * FROM performa_records WHERE month_key = ? ORDER BY date ASC, created_at ASC',
      [monthKey]
    );
    return rows.map(mapPerforma);
  }
  const rows = await query('SELECT * FROM performa_records ORDER BY date ASC, created_at ASC');
  return rows.map(mapPerforma);
}

export async function savePerformaRecord(record: Partial<PerformaRecord>): Promise<void> {
  const id = record.id || genId('pf');
  const monthKey = record.monthKey || getMonthKey(new Date().getFullYear(), new Date().getMonth() + 1);
  const date = record.date || '';
  const klik = record.klik === null || record.klik === undefined ? null : safeNum(record.klik);
  const pesanan = record.pesanan === null || record.pesanan === undefined ? null : safeNum(record.pesanan);
  const komisi = record.komisi === null || record.komisi === undefined ? null : safeNum(record.komisi);

  if (record.id) {
    await exec(
      `UPDATE performa_records SET month_key=?, date=?, klik=?, pesanan=?, komisi=? WHERE id=?`,
      [monthKey, date, klik, pesanan, komisi, id]
    );
  } else {
    await exec(
      `INSERT INTO performa_records(id, month_key, date, klik, pesanan, komisi, created_at)
       VALUES(?, ?, ?, ?, ?, ?, ?)`,
      [id, monthKey, date, klik, pesanan, komisi, nowMs()]
    );
  }
}

export async function deletePerformaRecord(id: string): Promise<void> {
  await exec('DELETE FROM performa_records WHERE id=?', [id]);
}

function mapPerforma(r: any): PerformaRecord {
  return {
    id: r.id,
    monthKey: r.month_key,
    date: r.date,
    klik: r.klik === null ? null : Number(r.klik),
    pesanan: r.pesanan === null ? null : Number(r.pesanan),
    komisi: r.komisi === null ? null : Number(r.komisi),
    createdAt: Number(r.created_at),
  };
}

/* ========================================================================
   Ledger periods & transactions (cair / kel)
   ======================================================================== */

export interface LedgerPeriod {
  id: string;
  module: 'cair' | 'kel';
  periodKey: string;
  saldoAwal: number;
  saldoAwalDate: string;
  pendapatanDate: string;
  pendapatanDesc: string;
  pendapatanAmount: number;
}

export interface LedgerTransaction {
  id: string;
  periodId: string;
  date: string;
  desc: string;
  debit: number;
  kredit: number;
  sourceCairId?: string;
}

export async function getLedgerPeriod(module: 'cair' | 'kel', periodKey: string): Promise<LedgerPeriod | null> {
  const rows = await query(
    'SELECT * FROM ledger_periods WHERE module=? AND period_key=?',
    [module, periodKey]
  );
  if (rows.length === 0) return null;
  return mapLedgerPeriod(rows[0]);
}

export async function getOrCreateLedgerPeriod(
  module: 'cair' | 'kel',
  periodKey: string
): Promise<LedgerPeriod> {
  const existing = await getLedgerPeriod(module, periodKey);
  if (existing) return existing;

  const isCair = module === 'cair';
  const id = genId(module === 'cair' ? 'cp' : 'kp');
  const firstDay = `${periodKey}-01`;
  const pendapatanDesc = isCair ? 'Pencairan' : 'Anggaran / Dana';

  await exec(
    `INSERT INTO ledger_periods(id, module, period_key, saldo_awal, saldo_awal_date, pendapatan_date, pendapatan_desc, pendapatan_amount, created_at)
     VALUES(?, ?, ?, 0, ?, ?, ?, 0, ?)`,
    [id, module, periodKey, firstDay, firstDay, pendapatanDesc, nowMs()]
  );

  return {
    id,
    module,
    periodKey,
    saldoAwal: 0,
    saldoAwalDate: firstDay,
    pendapatanDate: firstDay,
    pendapatanDesc,
    pendapatanAmount: 0,
  };
}

export async function saveLedgerPeriod(period: Partial<LedgerPeriod> & { module: 'cair' | 'kel'; periodKey: string }): Promise<void> {
  const existing = await getLedgerPeriod(period.module, period.periodKey);
  const id = existing?.id || genId(period.module === 'cair' ? 'cp' : 'kp');

  await exec(
    `INSERT INTO ledger_periods(id, module, period_key, saldo_awal, saldo_awal_date, pendapatan_date, pendapatan_desc, pendapatan_amount, created_at)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       saldo_awal=excluded.saldo_awal,
       saldo_awal_date=excluded.saldo_awal_date,
       pendapatan_date=excluded.pendapatan_date,
       pendapatan_desc=excluded.pendapatan_desc,
       pendapatan_amount=excluded.pendapatan_amount`,
    [
      id,
      period.module,
      period.periodKey,
      safeNum(period.saldoAwal ?? 0),
      period.saldoAwalDate || `${period.periodKey}-01`,
      period.pendapatanDate || `${period.periodKey}-01`,
      period.pendapatanDesc || (period.module === 'cair' ? 'Pencairan' : 'Anggaran / Dana'),
      safeNum(period.pendapatanAmount ?? 0),
      nowMs(),
    ]
  );
}

export async function getLedgerTransactions(periodId: string): Promise<LedgerTransaction[]> {
  const rows = await query(
    'SELECT * FROM ledger_transactions WHERE period_id=? ORDER BY date ASC, created_at ASC',
    [periodId]
  );
  return rows.map(mapLedgerTransaction);
}

export async function saveLedgerTransaction(tx: Partial<LedgerTransaction> & { periodId: string }): Promise<void> {
  const id = tx.id || genId(tx.periodId.includes('cair') ? 'tx' : 'kl');
  await exec(
    `INSERT INTO ledger_transactions(id, period_id, date, desc, debit, kredit, source_cair_id, created_at)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       date=excluded.date,
       desc=excluded.desc,
       debit=excluded.debit,
       kredit=excluded.kredit,
       source_cair_id=excluded.source_cair_id`,
    [
      id,
      tx.periodId,
      tx.date,
      tx.desc || '',
      safeNum(tx.debit ?? 0),
      safeNum(tx.kredit ?? 0),
      tx.sourceCairId || null,
      nowMs(),
    ]
  );
}

export async function deleteLedgerTransaction(id: string): Promise<void> {
  await exec('DELETE FROM ledger_transactions WHERE id=?', [id]);
}

function mapLedgerPeriod(r: any): LedgerPeriod {
  return {
    id: r.id,
    module: r.module,
    periodKey: r.period_key,
    saldoAwal: Number(r.saldo_awal),
    saldoAwalDate: r.saldo_awal_date,
    pendapatanDate: r.pendapatan_date,
    pendapatanDesc: r.pendapatan_desc,
    pendapatanAmount: Number(r.pendapatan_amount),
  };
}

function mapLedgerTransaction(r: any): LedgerTransaction {
  return {
    id: r.id,
    periodId: r.period_id,
    date: r.date,
    desc: r.desc,
    debit: Number(r.debit),
    kredit: Number(r.kredit),
    sourceCairId: r.source_cair_id || undefined,
  };
}

/* ========================================================================
   Kas (Buku Kas) periods & transactions
   ======================================================================== */

export interface KasPeriod {
  id: string;
  periodKey: string;
  saldoAwal: number;
}

export interface KasTransaction {
  id: string;
  periodId: string;
  date: string;
  nama: string;
  keterangan: string;
  debet: number;
  kredit: number;
  createdAt: number;
}

export async function getOrCreateKasPeriod(periodKey: string): Promise<KasPeriod> {
  const rows = await query('SELECT * FROM kas_periods WHERE period_key=?', [periodKey]);
  if (rows.length > 0) {
    return { id: rows[0].id, periodKey: rows[0].period_key, saldoAwal: Number(rows[0].saldo_awal) };
  }
  const id = genId('ks');
  await exec(
    'INSERT INTO kas_periods(id, period_key, saldo_awal, created_at) VALUES(?, ?, 0, ?)',
    [id, periodKey, nowMs()]
  );
  return { id, periodKey, saldoAwal: 0 };
}

export async function saveKasPeriod(period: Partial<KasPeriod> & { periodKey: string }): Promise<void> {
  const existing = await query('SELECT id FROM kas_periods WHERE period_key=?', [period.periodKey]);
  const id = existing.length > 0 ? existing[0].id : genId('ks');
  await exec(
    `INSERT INTO kas_periods(id, period_key, saldo_awal, created_at)
     VALUES(?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET saldo_awal=excluded.saldo_awal`,
    [id, period.periodKey, safeNum(period.saldoAwal ?? 0), nowMs()]
  );
}

export async function getKasTransactions(periodId: string): Promise<KasTransaction[]> {
  const rows = await query(
    'SELECT * FROM kas_transactions WHERE period_id=? ORDER BY date ASC, created_at ASC',
    [periodId]
  );
  return rows.map(mapKasTransaction);
}

export async function saveKasTransaction(tx: Partial<KasTransaction> & { periodId: string }): Promise<void> {
  const id = tx.id || genId('ks');
  await exec(
    `INSERT INTO kas_transactions(id, period_id, date, nama, keterangan, debet, kredit, created_at)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       date=excluded.date,
       nama=excluded.nama,
       keterangan=excluded.keterangan,
       debet=excluded.debet,
       kredit=excluded.kredit`,
    [
      id,
      tx.periodId,
      tx.date,
      tx.nama || '',
      tx.keterangan || '',
      safeNum(tx.debet ?? 0),
      safeNum(tx.kredit ?? 0),
      nowMs(),
    ]
  );
}

export async function deleteKasTransaction(id: string): Promise<void> {
  await exec('DELETE FROM kas_transactions WHERE id=?', [id]);
}

function mapKasTransaction(r: any): KasTransaction {
  return {
    id: r.id,
    periodId: r.period_id,
    date: r.date,
    nama: r.nama,
    keterangan: r.keterangan,
    debet: Number(r.debet),
    kredit: Number(r.kredit),
    createdAt: Number(r.created_at),
  };
}

/* ========================================================================
   Orders
   ======================================================================== */

export interface Order {
  id: string;
  orderNo: string;
  monthKey: string;
  date: string;
  nama: string;
  orderan: string;
  totalBelanja: number;
  modal: number;
  status: string;
  catatan: string;
  createdAt: number;
}

export async function getOrders(monthKey?: string): Promise<Order[]> {
  if (monthKey) {
    const rows = await query(
      'SELECT * FROM orders WHERE month_key=? ORDER BY date ASC, created_at ASC',
      [monthKey]
    );
    return rows.map(mapOrder);
  }
  const rows = await query('SELECT * FROM orders ORDER BY date ASC, created_at ASC');
  return rows.map(mapOrder);
}

export async function saveOrder(order: Partial<Order>): Promise<void> {
  const id = order.id || genId('ord');
  const monthKey = order.monthKey || getMonthKey(new Date().getFullYear(), new Date().getMonth() + 1);
  const date = order.date || '';
  const orderNo = order.orderNo || `ORD-${monthKey.replace('-', '')}-001`;
  await exec(
    `INSERT INTO orders(id, order_no, month_key, date, nama, orderan, total_belanja, modal, status, catatan, created_at)
     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       order_no=excluded.order_no,
       month_key=excluded.month_key,
       date=excluded.date,
       nama=excluded.nama,
       orderan=excluded.orderan,
       total_belanja=excluded.total_belanja,
       modal=excluded.modal,
       status=excluded.status,
       catatan=excluded.catatan`,
    [
      id,
      orderNo,
      monthKey,
      date,
      order.nama || '',
      order.orderan || '',
      safeNum(order.totalBelanja ?? 0),
      safeNum(order.modal ?? 0),
      order.status || 'Baru',
      order.catatan || '',
      nowMs(),
    ]
  );
}

export async function deleteOrder(id: string): Promise<void> {
  await exec('DELETE FROM orders WHERE id=?', [id]);
}

function mapOrder(r: any): Order {
  return {
    id: r.id,
    orderNo: r.order_no,
    monthKey: r.month_key,
    date: r.date,
    nama: r.nama,
    orderan: r.orderan,
    totalBelanja: Number(r.total_belanja),
    modal: Number(r.modal),
    status: r.status,
    catatan: r.catatan,
    createdAt: Number(r.created_at),
  };
}
