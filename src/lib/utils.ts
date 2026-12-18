export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function getMonthKey(y: number, m: number): string {
  return `${y}-${pad2(m)}`;
}

export function getPeriodLabel(y: number, m: number): string {
  return MONTHS[m - 1] + ' ' + y;
}

export function safeNum(v: any): number {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function formatIntID(n: number): string {
  return Math.round(Math.abs(Number(n) || 0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatRupiah(n: number, withSpace = false): string {
  const num = Number(n) || 0;
  const neg = num < 0;
  return (neg ? '-' : '') + (withSpace ? 'Rp ' : 'Rp') + formatIntID(num);
}

export function formatSlashDate(iso: string): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
  const p = iso.split('-');
  return p[2] + '/' + p[1] + '/' + p[0];
}

export function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function getDefaultDateForPeriod(y: number, m: number): string {
  const t = new Date();
  if (t.getFullYear() === y && (t.getMonth() + 1) === m) {
    return `${y}-${pad2(m)}-${pad2(t.getDate())}`;
  }
  return `${y}-${pad2(m)}-01`;
}

export function getDaysInMonth(y: number, m: number): number {
  return new Date(y, m, 0).getDate();
}
