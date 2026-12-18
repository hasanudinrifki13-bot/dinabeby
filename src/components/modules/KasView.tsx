'use client';

import * as React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Button, Input, Modal, Table, Th, Td, Tr, Card, cn } from '../ui';
import { formatRupiah, formatSlashDate, pad2, safeNum, getDefaultDateForPeriod } from '../../lib/utils';

interface KasPeriod {
  id: string;
  periodKey: string;
  saldoAwal: number;
}

interface KasTransaction {
  id: string;
  periodId: string;
  date: string;
  nama: string;
  keterangan: string;
  debet: number;
  kredit: number;
  createdAt: number;
}

interface KasViewProps {
  year: number;
  month: number;
  onPeriodChange: (year: number, month: number) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'warn') => void;
}

export function KasView({ year, month, onPeriodChange, onToast }: KasViewProps) {
  const monthKey = `${year}-${pad2(month)}`;
  const [period, setPeriod] = useState<KasPeriod | null>(null);
  const [transactions, setTransactions] = useState<KasTransaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [showTxModal, setShowTxModal] = useState(false);
  const [editingTx, setEditingTx] = useState<KasTransaction | null>(null);
  const [txForm, setTxForm] = useState({ date: '', nama: '', keterangan: '', debet: '', kredit: '' });

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      let pData = await fetch(`/api/kas?periodKey=${monthKey}`).then(r => r.json());
      if (!pData.id) {
        const createRes = await fetch('/api/kas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'getOrCreatePeriod', periodKey: monthKey }),
        });
        pData = await createRes.json();
      }
      setPeriod(pData);

      const tData = await fetch(`/api/kas?periodId=${pData.id}`).then(r => r.json());
      setTransactions(tData || []);
    } catch (e) {
      onToast('Gagal memuat buku kas', 'error');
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
      await fetch('/api/kas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'savePeriod', periodKey: monthKey, period }),
      });
      onToast('Periode disimpan', 'success');
      handleClosePeriodModal();
    } catch (e) {
      onToast('Gagal menyimpan periode', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleOpenTxModal = (tx?: KasTransaction) => {
    if (tx) {
      setEditingTx(tx);
      setTxForm({ date: tx.date, nama: tx.nama, keterangan: tx.keterangan, debet: String(tx.debet || ''), kredit: String(tx.kredit || '') });
    } else {
      setEditingTx(null);
      setTxForm({ date: getDefaultDateForPeriod(year, month), nama: '', keterangan: '', debet: '', kredit: '' });
    }
    setShowTxModal(true);
  };

  const handleCloseTxModal = () => {
    setShowTxModal(false);
    setEditingTx(null);
    setTxForm({ date: '', nama: '', keterangan: '', debet: '', kredit: '' });
  };

  const handleSaveTx = async () => {
    if (!period) return;
    setSaving(true);
    try {
      const payload = {
        ...(editingTx?.id && { id: editingTx.id }),
        periodId: period.id,
        date: txForm.date,
        nama: txForm.nama,
        keterangan: txForm.keterangan,
        debet: txForm.debet === '' ? 0 : Number(txForm.debet),
        kredit: txForm.kredit === '' ? 0 : Number(txForm.kredit),
      };
      await fetch('/api/kas', {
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
      await fetch('/api/kas', {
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

  const totalDebet = transactions.reduce((s, t) => s + t.debet, 0);
  const totalKredit = transactions.reduce((s, t) => s + t.kredit, 0);
  const saldoAkhir = (period?.saldoAwal || 0) + totalDebet - totalKredit;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-100">Buku Kas</h2>
        <div className="flex gap-2">
          <Button variant="teal" onClick={handleOpenPeriodModal}>⚙ Periode</Button>
          <Button variant="teal" onClick={() => handleOpenTxModal()}>+ Transaksi</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card><p className="text-sm text-slate-400">Saldo Awal</p><p className="text-xl font-bold text-teal-400">{formatRupiah(period?.saldoAwal || 0)}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Debet</p><p className="text-xl font-bold text-green-400">{formatRupiah(totalDebet)}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Kredit</p><p className="text-xl font-bold text-red-400">{formatRupiah(totalKredit)}</p></Card>
        <Card><p className="text-sm text-slate-400">Saldo Akhir</p><p className={cn('text-xl font-bold', saldoAkhir >= 0 ? 'text-green-400' : 'text-red-400')}>{formatRupiah(saldoAkhir)}</p></Card>
      </div>

      <Card>
        <Table>
          <thead>
            <Tr>
              <Th>Tanggal</Th>
              <Th>Nama</Th>
              <Th>Keterangan</Th>
              <Th className="text-right">Debet</Th>
              <Th className="text-right">Kredit</Th>
              <Th className="text-center">Aksi</Th>
            </Tr>
          </thead>
          <tbody>
            {loading ? (
              <Tr><Td colSpan={6} className="text-center py-8 text-slate-500">Memuat…</Td></Tr>
            ) : transactions.length === 0 ? (
              <Tr><Td colSpan={6} className="text-center py-8 text-slate-500">Belum ada transaksi</Td></Tr>
            ) : (
              transactions.map((t) => (
                <Tr key={t.id}>
                  <Td>{formatSlashDate(t.date)}</Td>
                  <Td>{t.nama}</Td>
                  <Td>{t.keterangan}</Td>
                  <Td className="text-right font-mono text-green-400">{t.debet ? formatRupiah(t.debet) : '-'}</Td>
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

      <Modal isOpen={showPeriodModal} onClose={handleClosePeriodModal} title="Pengaturan Periode Buku Kas">
        <div className="space-y-4">
          <Input label="Saldo Awal" type="number" value={period?.saldoAwal || 0} onChange={(e) => setPeriod(p => p ? { ...p, saldoAwal: safeNum(e.target.value) } : null)} min="0" step="1000" />
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-600">
            <Button variant="ghost" onClick={handleClosePeriodModal}>Batal</Button>
            <Button variant="teal" isLoading={saving} onClick={handleSavePeriod}>Simpan</Button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={showTxModal} onClose={handleCloseTxModal} title={editingTx ? 'Edit Transaksi Kas' : 'Tambah Transaksi Kas'}>
        <div className="space-y-4">
          <Input label="Tanggal" type="date" value={txForm.date} onChange={(e) => setTxForm({ ...txForm, date: e.target.value })} required />
          <Input label="Nama" value={txForm.nama} onChange={(e) => setTxForm({ ...txForm, nama: e.target.value })} required />
          <Input label="Keterangan" value={txForm.keterangan} onChange={(e) => setTxForm({ ...txForm, keterangan: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Debet (Masuk)" type="number" value={txForm.debet} onChange={(e) => setTxForm({ ...txForm, debet: e.target.value })} min="0" step="1000" placeholder="0" />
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