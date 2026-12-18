'use client';

import * as React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Card, cn } from '../ui';
import { formatRupiah } from '../../lib/utils';

interface DiagramViewProps {
  year: number;
  month: number;
  onPeriodChange: (year: number, month: number) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'warn') => void;
}

const MONTHS = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];

export function DiagramView({ year, month, onPeriodChange, onToast }: DiagramViewProps) {
  const monthKey = `${year}-${String(month).padStart(2, '0')}`;
  const [cairData, setCairData] = useState<{ period: any; transactions: any[] } | null>(null);
  const [kelData, setKelData] = useState<{ period: any; transactions: any[] } | null>(null);
  const [kasData, setKasData] = useState<{ period: any; transactions: any[] } | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch all three modules
      const [cairP, kelP, kasP] = await Promise.all([
        fetch(`/api/ledger?module=cair&periodKey=${monthKey}`).then(r => r.json()).catch(() => null),
        fetch(`/api/ledger?module=kel&periodKey=${monthKey}`).then(r => r.json()).catch(() => null),
        fetch(`/api/kas?periodKey=${monthKey}`).then(r => r.json()).catch(() => null),
      ]);

      if (cairP?.id) {
        const txs = await fetch(`/api/ledger?periodId=${cairP.id}`).then(r => r.json());
        setCairData({ period: cairP, transactions: txs || [] });
      }
      if (kelP?.id) {
        const txs = await fetch(`/api/ledger?periodId=${kelP.id}`).then(r => r.json());
        setKelData({ period: kelP, transactions: txs || [] });
      }
      if (kasP?.id) {
        const txs = await fetch(`/api/kas?periodId=${kasP.id}`).then(r => r.json());
        setKasData({ period: kasP, transactions: txs || [] });
      }
    } catch (e) {
      onToast('Gagal memuat diagram', 'error');
    } finally {
      setLoading(false);
    }
  }, [monthKey, onToast]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const getSummary = (data: { period: any; transactions: any[] } | null) => {
    if (!data) return { saldoAwal: 0, pendapatan: 0, debit: 0, kredit: 0, saldoAkhir: 0 };
    const totalDebit = data.transactions.reduce((s, t) => s + t.debit, 0);
    const totalKredit = data.transactions.reduce((s, t) => s + t.kredit, 0);
    return {
      saldoAwal: data.period.saldoAwal || 0,
      pendapatan: data.period.pendapatanAmount || 0,
      debit: totalDebit,
      kredit: totalKredit,
      saldoAkhir: (data.period.saldoAwal || 0) + (data.period.pendapatanAmount || 0) + totalDebit - totalKredit,
    };
  };

  const cair = getSummary(cairData);
  const kel = getSummary(kelData);
  const kas = getSummary(kasData);

  const totalMasuk = cair.saldoAwal + cair.pendapatan + cair.debit + kel.saldoAwal + kel.pendapatan + kel.debit + kas.saldoAwal + kas.debit;
  const totalKeluar = cair.kredit + kel.kredit + kas.kredit;

  if (loading) {
    return <div className="flex items-center justify-center h-64 text-slate-500">Memuat diagram…</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Diagram Alur Dana</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="border-teal-500/30">
          <h3 className="text-sm font-semibold text-teal-400 mb-3">Pencairan</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Saldo Awal</span><span>{formatRupiah(cair.saldoAwal)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Pendapatan</span><span className="text-green-400">{formatRupiah(cair.pendapatan)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Total Debit</span><span className="text-blue-400">{formatRupiah(cair.debit)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Total Kredit</span><span className="text-red-400">{formatRupiah(cair.kredit)}</span></div>
            <div className="flex justify-between border-t border-slate-600 pt-2"><span className="font-semibold">Saldo Akhir</span><span className={cn('font-bold', cair.saldoAkhir >= 0 ? 'text-green-400' : 'text-red-400')}>{formatRupiah(cair.saldoAkhir)}</span></div>
          </div>
        </Card>

        <Card className="border-amber-500/30">
          <h3 className="text-sm font-semibold text-amber-400 mb-3">Pengeluaran</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Saldo Awal</span><span>{formatRupiah(kel.saldoAwal)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Anggaran</span><span className="text-green-400">{formatRupiah(kel.pendapatan)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Total Debit</span><span className="text-blue-400">{formatRupiah(kel.debit)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Total Kredit</span><span className="text-red-400">{formatRupiah(kel.kredit)}</span></div>
            <div className="flex justify-between border-t border-slate-600 pt-2"><span className="font-semibold">Saldo Akhir</span><span className={cn('font-bold', kel.saldoAkhir >= 0 ? 'text-green-400' : 'text-red-400')}>{formatRupiah(kel.saldoAkhir)}</span></div>
          </div>
        </Card>

        <Card className="border-blue-500/30">
          <h3 className="text-sm font-semibold text-blue-400 mb-3">Buku Kas</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Saldo Awal</span><span>{formatRupiah(kas.saldoAwal)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Total Debit</span><span className="text-green-400">{formatRupiah(kas.debit)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Total Kredit</span><span className="text-red-400">{formatRupiah(kas.kredit)}</span></div>
            <div className="flex justify-between border-t border-slate-600 pt-2"><span className="font-semibold">Saldo Akhir</span><span className={cn('font-bold', kas.saldoAkhir >= 0 ? 'text-green-400' : 'text-red-400')}>{formatRupiah(kas.saldoAkhir)}</span></div>
          </div>
        </Card>
      </div>

      <Card className="mb-6">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Ringkasan Keseluruhan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="text-sm text-green-400">Total Masuk (Debit + Saldo + Pendapatan)</p>
            <p className="text-3xl font-bold text-green-400 mt-1">{formatRupiah(totalMasuk)}</p>
          </div>
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-sm text-red-400">Total Keluar (Kredit)</p>
            <p className="text-3xl font-bold text-red-400 mt-1">{formatRupiah(totalKeluar)}</p>
          </div>
        </div>
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400">Selisih Bersih</p>
          <p className={cn('text-3xl font-bold', totalMasuk - totalKeluar >= 0 ? 'text-green-400' : 'text-red-400')}>{formatRupiah(totalMasuk - totalKeluar)}</p>
        </div>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Visualisasi Sederhana</h3>
        <div className="h-48 flex items-end justify-around px-4">
          <div className="flex flex-col items-center w-20">
            <div className={cn('w-full rounded-t transition-all duration-500', 'bg-teal-500')} style={{ height: `${Math.max(10, (cair.saldoAkhir / Math.max(1, totalMasuk)) * 100)}%` }} />
            <span className="text-xs text-slate-400 mt-2 text-center">Pencairan</span>
          </div>
          <div className="flex flex-col items-center w-20">
            <div className={cn('w-full rounded-t transition-all duration-500', 'bg-amber-500')} style={{ height: `${Math.max(10, (kel.saldoAkhir / Math.max(1, totalMasuk)) * 100)}%` }} />
            <span className="text-xs text-slate-400 mt-2 text-center">Pengeluaran</span>
          </div>
          <div className="flex flex-col items-center w-20">
            <div className={cn('w-full rounded-t transition-all duration-500', 'bg-blue-500')} style={{ height: `${Math.max(10, (kas.saldoAkhir / Math.max(1, totalMasuk)) * 100)}%` }} />
            <span className="text-xs text-slate-400 mt-2 text-center">Buku Kas</span>
          </div>
        </div>
      </Card>
    </div>
  );
}