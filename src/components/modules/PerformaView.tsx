'use client';

import * as React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Button, Input, Modal, Table, Th, Td, Tr, Badge, Card, cn } from '../ui';
import { getMonthKey, getPeriodLabel, formatRupiah, formatSlashDate, pad2, safeNum, getDefaultDateForPeriod } from '../../lib/utils';

interface PerformaRecord {
  id: string;
  monthKey: string;
  date: string;
  klik: number | null;
  pesanan: number | null;
  komisi: number | null;
  createdAt: number;
}

interface PerformaViewProps {
  year: number;
  month: number;
  onPeriodChange: (year: number, month: number) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'warn') => void;
}

export function PerformaView({ year, month, onPeriodChange, onToast }: PerformaViewProps) {
  const monthKey = getMonthKey(year, month);
  const [records, setRecords] = useState<PerformaRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState<PerformaRecord | null>(null);
  const [form, setForm] = useState({ date: '', klik: '', pesanan: '', komisi: '' });
  const [descSuggestions, setDescSuggestions] = useState<string[]>([]);

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/performa?monthKey=${monthKey}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal memuat');
      setRecords(data || []);
    } catch (e) {
      onToast('Gagal memuat data performa', 'error');
    } finally {
      setLoading(false);
    }
  }, [monthKey, onToast]);

  useEffect(() => { fetchRecords(); }, [fetchRecords]);

  const handleOpenModal = (rec?: PerformaRecord) => {
    if (rec) {
      setEditingRecord(rec);
      setForm({
        date: rec.date,
        klik: rec.klik === null ? '' : String(rec.klik),
        pesanan: rec.pesanan === null ? '' : String(rec.pesanan),
        komisi: rec.komisi === null ? '' : String(rec.komisi),
      });
    } else {
      setEditingRecord(null);
      const defaultDate = getDefaultDateForPeriod(year, month);
      setForm({ date: defaultDate, klik: '', pesanan: '', komisi: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingRecord(null);
    setForm({ date: '', klik: '', pesanan: '', komisi: '' });
  };

  const handleSave = async () => {
    const id = editingRecord?.id;
    setSaving(id || 'new');
    try {
      const payload = {
        ...(id && { id }),
        monthKey,
        date: form.date,
        klik: form.klik === '' ? null : Number(form.klik),
        pesanan: form.pesanan === '' ? null : Number(form.pesanan),
        komisi: form.komisi === '' ? null : Number(form.komisi),
      };
      const res = await fetch('/api/performa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
      onToast(id ? 'Diperbarui' : 'Ditambahkan', 'success');
      fetchRecords();
      handleCloseModal();
    } catch (e) {
      onToast('Gagal menyimpan', 'error');
    } finally {
      setSaving(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus record ini?')) return;
    try {
      const res = await fetch('/api/performa', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error('Gagal menghapus');
      onToast('Dihapus', 'success');
      fetchRecords();
    } catch (e) {
      onToast('Gagal menghapus', 'error');
    }
  };

  const totalKlik = records.reduce((s, r) => s + (r.klik || 0), 0);
  const totalPesanan = records.reduce((s, r) => s + (r.pesanan || 0), 0);
  const totalKomisi = records.reduce((s, r) => s + (r.komisi || 0), 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-100">Tracker Performa</h2>
        <Button variant="teal" onClick={() => handleOpenModal()}>+ Tambah Record</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><p className="text-sm text-slate-400">Total Klik</p><p className="text-2xl font-bold text-teal-400">{totalKlik.toLocaleString('id-ID')}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Pesanan</p><p className="text-2xl font-bold text-amber-400">{totalPesanan.toLocaleString('id-ID')}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Komisi</p><p className="text-2xl font-bold text-green-400">{formatRupiah(totalKomisi)}</p></Card>
      </div>

      <Card>
        <Table>
          <thead>
            <Tr>
              <Th>Tanggal</Th>
              <Th className="text-right">Klik</Th>
              <Th className="text-right">Pesanan</Th>
              <Th className="text-right">Komisi</Th>
              <Th className="text-center">Aksi</Th>
            </Tr>
          </thead>
          <tbody>
            {loading ? (
              <Tr><Td colSpan={5} className="text-center py-8 text-slate-500">Memuat…</Td></Tr>
            ) : records.length === 0 ? (
              <Tr><Td colSpan={5} className="text-center py-8 text-slate-500">Belum ada data</Td></Tr>
            ) : (
              records.map((r) => (
                <Tr key={r.id}>
                  <Td>{formatSlashDate(r.date)}</Td>
                  <Td className="text-right font-mono">{r.klik === null ? '-' : r.klik.toLocaleString('id-ID')}</Td>
                  <Td className="text-right font-mono">{r.pesanan === null ? '-' : r.pesanan.toLocaleString('id-ID')}</Td>
                  <Td className="text-right font-mono">{r.komisi === null ? '-' : formatRupiah(r.komisi)}</Td>
                  <Td className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleOpenModal(r)} className="h-8 w-8 p-0">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </Button>
                      <Button variant="ghost" size="sm" danger onClick={() => handleDelete(r.id)} className="h-8 w-8 p-0">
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

      <Modal isOpen={showModal} onClose={handleCloseModal} title={editingRecord ? 'Edit Record' : 'Tambah Record'}>
        <div className="space-y-4">
          <Input label="Tanggal" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <div className="grid grid-cols-3 gap-3">
            <Input label="Klik" type="number" value={form.klik} onChange={(e) => setForm({ ...form, klik: e.target.value })} min="0" step="1" />
            <Input label="Pesanan" type="number" value={form.pesanan} onChange={(e) => setForm({ ...form, pesanan: e.target.value })} min="0" step="1" />
            <Input label="Komisi" type="number" value={form.komisi} onChange={(e) => setForm({ ...form, komisi: e.target.value })} min="0" step="1000" />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-600">
            <Button variant="ghost" onClick={handleCloseModal}>Batal</Button>
            <Button variant="teal" isLoading={saving !== null} onClick={handleSave}>{editingRecord ? 'Simpan' : 'Tambah'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}