'use client';

import * as React from 'react';
import { Button, cn, useToasts, ToastContainer } from './ui';

export { useToasts, ToastContainer };

const TABS = [
  { key: 'performa', label: 'Tracker Performa', icon: '📈' },
  { key: 'cair', label: 'Alur Pencairan', icon: '💧' },
  { key: 'kel', label: 'Rincian Pengeluaran', icon: '💸' },
  { key: 'diagram', label: 'Diagram', icon: '📊' },
  { key: 'kas', label: 'Buku Kas', icon: '🏦' },
  { key: 'order', label: 'Orderan', icon: '🧾' },
];

interface NavProps {
  activeTab: string;
  onTabChange: (key: string) => void;
  userName: string;
  onSaveMeta: (meta: { activeTab: string; userName: string; year: number; month: number }) => void;
  year: number;
  month: number;
  onPeriodChange: (year: number, month: number) => void;
}

export function Nav({ activeTab, onTabChange, userName, onSaveMeta, year, month }: NavProps) {
  const [open, setOpen] = React.useState(false);
  const [localUser, setLocalUser] = React.useState(userName);
  const [localYear, setLocalYear] = React.useState(year);
  const [localMonth, setLocalMonth] = React.useState(month);

  React.useEffect(() => {
    setLocalUser(userName);
    setLocalYear(year);
    setLocalMonth(month);
  }, [userName, year, month]);

  const handleSave = () => {
    onSaveMeta({ activeTab, userName: localUser, year: localYear, month: localMonth });
    setOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-16 border-b border-slate-700 bg-slate-900/95 backdrop-blur z-40 flex items-center px-4 md:px-6 gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xl font-bold text-teal-400 tracking-tight">DINARBABY</span>
          <span className="text-xs font-medium text-slate-400 border border-slate-700 px-2 py-0.5 rounded">
            {userName || 'TURSO'}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-start md:justify-center gap-1.5 overflow-x-auto py-1">
          {TABS.map((t) => (
            <Button
              key={t.key}
              variant={activeTab === t.key ? 'teal' : 'default'}
              size="sm"
              onClick={() => onTabChange(t.key)}
              className="whitespace-nowrap"
            >
              <span className="mr-1.5">{t.icon}</span>
              {t.label}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="ghost" size="sm" onClick={() => setOpen(true)} title="Pengaturan">
            ⚙
          </Button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md bg-slate-800 rounded-lg border border-slate-600 shadow-2xl z-10 p-6">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">Pengaturan Aplikasi</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Nama Pengguna</label>
                <input
                  className="w-full rounded border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-slate-100 focus:border-teal-500 outline-none"
                  value={localUser}
                  onChange={(e) => setLocalUser(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Tahun</label>
                  <input
                    type="number"
                    className="w-full rounded border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-slate-100 focus:border-teal-500 outline-none"
                    value={localYear}
                    onChange={(e) => setLocalYear(Number(e.target.value) || new Date().getFullYear())}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Bulan</label>
                  <select
                    className="w-full rounded border border-slate-600 bg-slate-700 px-3 py-2 text-sm text-slate-100 focus:border-teal-500 outline-none"
                    value={localMonth}
                    onChange={(e) => setLocalMonth(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
                      <option key={m} value={m}>
                        {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][m - 1]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Batal
              </Button>
              <Button variant="teal" onClick={handleSave}>
                Simpan
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export interface PeriodControlsProps {
  year: number;
  month: number;
  onPrev: () => void;
  onNext: () => void;
  onChange: (year: number, month: number) => void;
  label: string;
}

export function PeriodControls({ year, month, onPrev, onNext, label }: PeriodControlsProps) {
  const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="sm" onClick={onPrev} className="h-8 w-8 p-0">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </Button>
      <span className="font-medium text-slate-200">
        {label}: {MONTHS[month - 1]} {year}
      </span>
      <Button variant="ghost" size="sm" onClick={onNext} className="h-8 w-8 p-0">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </Button>
    </div>
  );
}

export function useAppMeta() {
  const [meta, setMeta] = React.useState<{ activeTab: string; userName: string; year: number; month: number }>({
    activeTab: 'performa',
    userName: '',
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
  });
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch('/api/meta')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load meta'))))
      .then((data) =>
        setMeta({
          activeTab: data.activeTab || 'performa',
          userName: data.userName || '',
          year: Number(data.year) || new Date().getFullYear(),
          month: Number(data.month) || new Date().getMonth() + 1,
        })
      )
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, []);

  const saveMeta = React.useCallback((updates: Partial<typeof meta>) => {
    fetch('/api/meta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    }).catch(console.error);
    setMeta((prev) => ({ ...prev, ...updates }));
  }, []);

  return { meta, saveMeta, loading };
}

export function StatusIndicator() {
  const [status, setStatus] = React.useState<'checking' | 'connected' | 'disconnected'>('checking');

  React.useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch('/api/health');
        setStatus(res.ok ? 'connected' : 'disconnected');
      } catch {
        setStatus('disconnected');
      }
    };
    check();
    const id = setInterval(check, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="flex items-center gap-1.5 text-xs text-slate-300">
      <span
        className={cn(
          'w-2 h-2 rounded-full',
          status === 'connected' ? 'bg-teal-500' : status === 'checking' ? 'bg-amber-400' : 'bg-red-500'
        )}
      />
      {status === 'connected' ? 'Terhubung ke Turso' : status === 'checking' ? 'Menghubungkan…' : 'Terputus dari Turso'}
    </span>
  );
}
