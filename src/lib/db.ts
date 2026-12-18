import { createClient } from '@libsql/client';

// Konfigurasi koneksi ke Turso (libsql)
const url = import.meta.env.PUBLIC_TURSO_URL ?? 'libsql://dinabeby-rifky.aws-ap-southeast-1.turso.io';
const authToken = import.meta.env.TURSO_AUTH_TOKEN ?? undefined;

export const turso = createClient({
  url,
  authToken,
});

/**
 * Execute a read-only query against Turso.
 */
export async function query(sql: string, args: any[] = []): Promise<any[]> {
  const result = await turso.execute({ sql, args });
  return result.rows as any[];
}

/**
 * Execute a write statement (INSERT/UPDATE/DELETE) against Turso.
 */
export async function exec(sql: string, args: any[] = []): Promise<void> {
  await turso.execute({ sql, args });
}

let initPromise: Promise<void> | null = null;

/**
 * Initialize the database schema (tables) if they do not exist.
 * Memoized so it only runs once per server lifecycle and uses a single batch call.
 */
export function initDb(): Promise<void> {
  if (!initPromise) {
    initPromise = turso
      .batch(
        [
          `CREATE TABLE IF NOT EXISTS app_meta (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
          )`,
          `CREATE TABLE IF NOT EXISTS performa_records (
            id TEXT PRIMARY KEY,
            month_key TEXT NOT NULL,
            date TEXT NOT NULL,
            klik INTEGER,
            pesanan INTEGER,
            komisi INTEGER,
            created_at INTEGER NOT NULL
          )`,
          `CREATE INDEX IF NOT EXISTS idx_performa_month_key ON performa_records(month_key)`,
          `CREATE TABLE IF NOT EXISTS ledger_periods (
            id TEXT PRIMARY KEY,
            module TEXT NOT NULL,
            period_key TEXT NOT NULL,
            saldo_awal INTEGER NOT NULL DEFAULT 0,
            saldo_awal_date TEXT NOT NULL,
            pendapatan_date TEXT NOT NULL,
            pendapatan_desc TEXT NOT NULL,
            pendapatan_amount INTEGER NOT NULL DEFAULT 0,
            created_at INTEGER NOT NULL DEFAULT (strftime('%s','now') * 1000)
          )`,
          `CREATE INDEX IF NOT EXISTS idx_ledger_periods_module_period ON ledger_periods(module, period_key)`,
          `CREATE TABLE IF NOT EXISTS ledger_transactions (
            id TEXT PRIMARY KEY,
            period_id TEXT NOT NULL,
            date TEXT NOT NULL,
            desc TEXT NOT NULL,
            debit INTEGER NOT NULL DEFAULT 0,
            kredit INTEGER NOT NULL DEFAULT 0,
            source_cair_id TEXT,
            created_at INTEGER NOT NULL DEFAULT (strftime('%s','now') * 1000)
          )`,
          `CREATE INDEX IF NOT EXISTS idx_ledger_tx_period ON ledger_transactions(period_id)`,
          `CREATE TABLE IF NOT EXISTS kas_periods (
            id TEXT PRIMARY KEY,
            period_key TEXT NOT NULL,
            saldo_awal INTEGER NOT NULL DEFAULT 0,
            created_at INTEGER NOT NULL DEFAULT (strftime('%s','now') * 1000)
          )`,
          `CREATE INDEX IF NOT EXISTS idx_kas_periods_period ON kas_periods(period_key)`,
          `CREATE TABLE IF NOT EXISTS kas_transactions (
            id TEXT PRIMARY KEY,
            period_id TEXT NOT NULL,
            date TEXT NOT NULL,
            nama TEXT NOT NULL,
            keterangan TEXT NOT NULL,
            debet INTEGER NOT NULL DEFAULT 0,
            kredit INTEGER NOT NULL DEFAULT 0,
            created_at INTEGER NOT NULL DEFAULT (strftime('%s','now') * 1000)
          )`,
          `CREATE INDEX IF NOT EXISTS idx_kas_tx_period ON kas_transactions(period_id)`,
          `CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            order_no TEXT NOT NULL,
            month_key TEXT NOT NULL,
            date TEXT NOT NULL,
            nama TEXT NOT NULL,
            orderan TEXT NOT NULL,
            total_belanja INTEGER NOT NULL DEFAULT 0,
            modal INTEGER NOT NULL DEFAULT 0,
            status TEXT NOT NULL DEFAULT 'Baru',
            catatan TEXT NOT NULL DEFAULT '',
            created_at INTEGER NOT NULL DEFAULT (strftime('%s','now') * 1000)
          )`,
          `CREATE INDEX IF NOT EXISTS idx_orders_month_key ON orders(month_key)`,
        ],
        'write'
      )
      .then(() => undefined)
      .catch((err) => {
        initPromise = null;
        throw err;
      });
  }
  return initPromise;
}
