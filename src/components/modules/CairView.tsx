'use client';

import * as React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Button, Input, Modal, Table, Th, Td, Tr, Badge, Card, cn } from '../ui';
import { formatRupiah, formatSlashDate, pad2, safeNum, getDefaultDateForPeriod } from '../../lib/utils';

interface LedgerPeriod {
  id: string;
  module: 'cair' | 'kel';
  periodKey: string;
  saldoAwal: number;
  saldoAwalDate: string;
  pendapatanDate: string;
  pendapatanDesc: string;
  pendapatanAmount: number;
}

interface LedgerTransaction {
  id: string;
  periodId: string;
  date: string;
  desc: string;
  debit: number;
  kredit: number;
  sourceCairId?: string;
}

interface CairViewProps {
  year: number;
  month: number;
  onPeriodChange: (year: number, month: number) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'warn') => void;
}

export function CairView({ year, month, onPeriodChange, onToast }: CairViewProps) {
  const monthKey = `${year}-${pad2(month)}`;
  const [period, setPeriod] = useState<LedgerPeriod | null>(null);
  const [transactions, setTransactions] = useState<LedgerTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showTxModal, setShowTxModal] = useState(false);
  const [editingTx, setEditingTx] = useState<LedgerTransaction | null>(null);
  const [txForm, setTxForm] = useState({ date: '', desc: '', debit: '', kredit: '' });
  const [descSuggestions, setDescSuggestions] = useState<string[]>(['Pencairan']);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, tRes] = await Promise.all([
        fetch(`/api/ledger?module=cair&periodKey=${monthKey}`),
        fetch(`/api/ledger?module=cair&periodKey=${monthKey}&action=getOrCreate`),
      ]);
      // Try to get period first, if not exist create it
      let pData = await pRes.json();
      if (!pRes.ok || !pData.id) {
        const createRes = await fetch('/api/ledger', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'getOrCreatePeriod', module: 'cair', periodKey: monthKey }),
        });
        pData = await createRes.json();
      }
      setPeriod(pData);

      const tData = await fetch(`/api/ledger?periodId=${pData.id}`).then(r => r.json());
      setTransactions(tData || []);
    } catch (e) {
      onToast('Gagal memuat data pencairan', 'error');
    } finally {
      setLoading(false);
    }
  }, [monthKey, onToast]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleOpenPeriodModal = () => setShowPeriodModal(true);
  const handleClosePeriodModal = () => setShowPeriodModal(false);

  const handleSavePeriod = async () => {
    if (!period) return;
    setSaving(true);
    try {
      await fetch('/api/ledger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'savePeriod', module: 'cair', periodKey: monthKey, period }),
      });
      onToast('Periode disimpan', 'success');
      handleClosePeriodModal();
    } catch (e) {
      onToast('Gagal menyimpan periode', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleOpenTxModal = (tx?: LedgerTransaction) => {
    if (tx) {
      setEditingTx(tx);
      setTxForm({ date: tx.date, desc: tx.desc, debit: String(tx.debit || ''), kredit: String(tx.kredit || '') });
    } else {
      setEditingTx(null);
      setTxForm({ date: getDefaultDateForPeriod(year, month), desc: '', debit: '', kredit: '' });
    }
    setShowTxModal(true);
  };

  const handleCloseTxModal = () => {
    setShowTxModal(false);
    setEditingTx(null);
    setTxForm({ date: '', desc: '', debit: '', kredit: '' });
  };

  const handleSaveTx = async () => {
    if (!period) return;
    setSaving(true);
    try {
      const payload = {
        ...(editingTx?.id && { id: editingTx.id }),
        periodId: period.id,
        date: txForm.date,
        desc: txForm.desc,
        debit: txForm.debit === '' ? 0 : Number(txForm.debit),
        kredit: txForm.kredit === '' ? 0 : Number(txForm.kredit),
      };
      await fetch('/api/ledger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'saveTransaction', transaction: payload }),
      });
      onToast(editingTx ? 'Diperbarui' : 'Ditambahkan', 'success');
      fetchData();
      handleCloseTxModal();
    } catch (e) {
      onToast('Gagal menyimpan transaksi', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTx = async (id: string) => {
    if (!confirm('Hapus transaksi ini?')) return;
    try {
      await fetch('/api/ledger', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      onToast('Dihapus', 'success');
      fetchData();
    } catch (e) {
      onToast('Gagal menghapus', 'error');
    }
  };

  const totalDebit = transactions.reduce((s, t) => s + t.debit, 0);
  const totalKredit = transactions.reduce((s, t) => s + t.kredit, 0);
  const saldoAkhir = (period?.saldoAwal || 0) + (period?.pendapatanAmount || 0) + totalDebit - totalKredit;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-100">Alur Pencairan</h2>
        <div className="flex gap-2">
          <Button variant="teal" onClick={handleOpenPeriodModal}>⚙ Periode</Button>
          <Button variant="teal" onClick={() => handleOpenTxModal()}>+ Transaksi</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><p className="text-sm text-slate-400">Saldo Awal</p><p className="text-xl font-bold text-teal-400">{formatRupiah(period?.saldoAwal || 0)}</p></Card>
        <Card><p className="text-sm text-slate-400">Pendapatan</p><p className="text-xl font-bold text-green-400">{formatRupiah(period?.pendapatanAmount || 0)}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Debit</p><p className="text-xl font-bold text-blue-400">{formatRupiah(totalDebit)}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Kredit</p><p className="text-xl font-bold text-red-400">{formatRupiah(totalKredit)}</p></Card>
      </div>

      <Card className="mb-6">
        <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
          <span className="font-semibold">Saldo Akhir</span>
          <span className={cn('text-2xl font-bold', saldoAkhir >= 0 ? 'text-green-400' : 'text-red-400')}>{formatRupiah(saldoAkhir)}</span>
        </div>
      </Card>

      <Card>
        <Table>
          <thead>
            <Tr>
              <Th>Tanggal</Th>
              <Th>Keterangan</Th>
              <Th className="text-right">Debit</Th>
              <Th className="text-right">Kredit</Th>
              <Th className="text-center">Aksi</Th>
            </Tr>
          </thead>
          <tbody>
            {loading ? (
              <Tr><Td colSpan={5} className="text-center py-8 text-slate-500">Memuat…</Td></Tr>
            ) : transactions.length === 0 ? (
              <Tr><Td colSpan={5} className="text-center py-8 text-slate-500">Belum ada transaksi</Td></Tr>
            ) : (
              transactions.map((t) => (
                <Tr key={t.id}>
                  <Td>{formatSlashDate(t.date)}</Td>
                  <Td>{t.desc}</Td>
                  <Td className="text-right font-mono text-green-400">{t.debit ? formatRupiah(t.debit) : '-'}</Td>
                  <Td className="text-right font-mono text-red-400">{t.kredit ? formatRupiah(t.kredit) : '-'}</Td>
                  <Td className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleOpenTxModal(t)} className="h-8 w-8 p-0">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </Button>
                      <Button variant="ghost" size="sm" danger onClick={() => handleDeleteTx(t.id)} className="h-8 w-8 p-0">
                        <svg className="h-4 w-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </Button>
                    </div>
                  </Td>
                </Tr>
              ))
            )}
          </tbody>
        </Table>
      </Card>

      <Modal isOpen={showPeriodModal} onClose={handleClosePeriodModal} title="Pengaturan Periode Pencairan">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Saldo Awal" type="number" value={period?.saldoAwal || 0} onChange={(e) => setPeriod(p => p ? { ...p, saldoAwal: safeNum(e.target.value) } : null)} min="0" step="1000" />
            <Input label="Tgl Saldo Awal" type="date" value={period?.saldoAwalDate || ''} onChange={(e) => setPeriod(p => p ? { ...p, saldoAwalDate: e.target.value } : null)} />
            <Input label="Tgl Pendapatan" type="date" value={period?.pendapatanDate || ''} onChange={(e) => setPeriod(p => p ? { ...p, pendapatanDate: e.target.value } : null)} />
            <Input label="Keterangan Pendapatan" value={period?.pendapatanDesc || ''} onChange={(e) => setPeriod(p => p ? { ...p, pendapatanDesc: e.target.value } : null)} />
          </div>
          <Input label="Jumlah Pendapatan" type="number" value={period?.pendapatanAmount || 0} onChange={(e) => setPeriod(p => p ? { ...p, pendapatanAmount: safeNum(e.target.value) } : null)} min="0" step="1000" />
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-600">
            <Button variant="ghost" onClick={handleClosePeriodModal}>Batal</Button>
            <Button variant="teal" isLoading={saving} onClick={handleSavePeriod}>Simpan</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={showTxModal} onClose={handleCloseTxModal} title={editingTx ? 'Edit Transaksi' : 'Tambah Transaksi'}>
        <div className="space-y-4">
          <Input label="Tanggal" type="date" value={txForm.date} onChange={(e) => setTxForm({ ...txForm, date: e.target.value })} required />
          <div className="relative">
            <Input label="Keterangan" value={txForm.desc} onChange={(e) => setTxForm({ ...txForm, desc: e.target.value })} list="cairDescList" required />
            <datalist id="cairDescList">
              {descSuggestions.map(d => <option key={d} value={d} />)}
            </datalist>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Debit (Masuk)" type="number" value={txForm.debit} onChange={(e) => setTxForm({ ...txForm, debit: e.target.value })} min="0" step="1000" placeholder="0" />
            <Input label="Kredit (Keluar)" type="number" value={txForm.kredit} onChange={(e) => setTxForm({ ...txForm, kredit: e.target.value })} min="0" step="1000" placeholder="0" />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-600">
            <Button variant="ghost" onClick={handleCloseTxModal}>Batal</Button>
            <Button variant="teal" isLoading={saving} onClick={handleSaveTx}>{editingTx ? 'Simpan' : 'Tambah'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}