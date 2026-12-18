'use client';

import * as React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { Button, Input, Modal, Table, Th, Td, Tr, Card, Badge, cn } from '../ui';
import { formatRupiah, formatSlashDate, pad2, safeNum, getDefaultDateForPeriod } from '../../lib/utils';

interface Order {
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

const ORDER_STATUSES = ['Baru', 'Proses', 'Selesai', 'Batal'];

interface OrderViewProps {
  year: number;
  month: number;
  onPeriodChange: (year: number, month: number) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'warn') => void;
}

export function OrderView({ year, month, onPeriodChange, onToast }: OrderViewProps) {
  const monthKey = `${year}-${pad2(month)}`;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [form, setForm] = useState({
    date: '',
    nama: '',
    orderan: '',
    totalBelanja: '',
    modal: '',
    status: 'Baru',
    catatan: '',
  });

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?monthKey=${monthKey}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal memuat');
      setOrders(data || []);
    } catch (e) {
      onToast('Gagal memuat orderan', 'error');
    } finally {
      setLoading(false);
    }
  }, [monthKey, onToast]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleOpenModal = (order?: Order) => {
    if (order) {
      setEditingOrder(order);
      setForm({
        date: order.date,
        nama: order.nama,
        orderan: order.orderan,
        totalBelanja: String(order.totalBelanja),
        modal: String(order.modal),
        status: order.status,
        catatan: order.catatan,
      });
    } else {
      setEditingOrder(null);
      setForm({
        date: getDefaultDateForPeriod(year, month),
        nama: '',
        orderan: '',
        totalBelanja: '',
        modal: '',
        status: 'Baru',
        catatan: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingOrder(null);
    setForm({ date: '', nama: '', orderan: '', totalBelanja: '', modal: '', status: 'Baru', catatan: '' });
  };

  const handleSave = async () => {
    const id = editingOrder?.id;
    setSaving(true);
    try {
      const payload = {
        ...(id && { id }),
        monthKey,
        date: form.date,
        nama: form.nama,
        orderan: form.orderan,
        totalBelanja: form.totalBelanja === '' ? 0 : Number(form.totalBelanja),
        modal: form.modal === '' ? 0 : Number(form.modal),
        status: form.status,
        catatan: form.catatan,
      };
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal menyimpan');
      onToast(id ? 'Diperbarui' : 'Ditambahkan', 'success');
      fetchOrders();
      handleCloseModal();
    } catch (e) {
      onToast('Gagal menyimpan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus orderan ini?')) return;
    try {
      const res = await fetch('/api/orders', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error('Gagal menghapus');
      onToast('Dihapus', 'success');
      fetchOrders();
    } catch (e) {
      onToast('Gagal menghapus', 'error');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Selesai': return <Badge variant="teal">{status}</Badge>;
      case 'Proses': return <Badge variant="amber">{status}</Badge>;
      case 'Batal': return <Badge variant="red">{status}</Badge>;
      default: return <Badge>{status}</Badge>;
    }
  };

  const totalBelanja = orders.reduce((s, o) => s + o.totalBelanja, 0);
  const totalModal = orders.reduce((s, o) => s + o.modal, 0);
  const totalLaba = totalBelanja - totalModal;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-100">Orderan</h2>
        <Button variant="teal" onClick={() => handleOpenModal()}>+ Tambah Order</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><p className="text-sm text-slate-400">Total Belanja</p><p className="text-2xl font-bold text-green-400">{formatRupiah(totalBelanja)}</p></Card>
        <Card><p className="text-sm text-slate-400">Total Modal</p><p className="text-2xl font-bold text-amber-400">{formatRupiah(totalModal)}</p></Card>
        <Card><p className="text-sm text-slate-400">Estimasi Laba</p><p className={cn('text-2xl font-bold', totalLaba >= 0 ? 'text-teal-400' : 'text-red-400')}>{formatRupiah(totalLaba)}</p></Card>
      </div>

      <Card>
        <Table>
          <thead>
            <Tr>
              <Th>Tanggal</Th>
              <Th>No. Order</Th>
              <Th>Nama</Th>
              <Th>Orderan</Th>
              <Th className="text-right">Total Belanja</Th>
              <Th className="text-right">Modal</Th>
              <Th>Status</Th>
              <Th className="text-center">Aksi</Th>
            </Tr>
          </thead>
          <tbody>
            {loading ? (
              <Tr><Td colSpan={8} className="text-center py-8 text-slate-500">Memuat…</Td></Tr>
            ) : orders.length === 0 ? (
              <Tr><Td colSpan={8} className="text-center py-8 text-slate-500">Belum ada orderan</Td></Tr>
            ) : (
              orders.map((o) => (
                <Tr key={o.id}>
                  <Td>{formatSlashDate(o.date)}</Td>
                  <Td className="font-mono text-xs">{o.orderNo}</Td>
                  <Td>{o.nama}</Td>
                  <Td className="max-w-xs truncate">{o.orderan}</Td>
                  <Td className="text-right font-mono">{formatRupiah(o.totalBelanja)}</Td>
                  <Td className="text-right font-mono">{formatRupiah(o.modal)}</Td>
                  <Td>{getStatusBadge(o.status)}</Td>
                  <Td className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleOpenModal(o)} className="h-8 w-8 p-0">
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </Button>
                      <Button variant="ghost" size="sm" danger onClick={() => handleDelete(o.id)} className="h-8 w-8 p-0">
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

      <Modal isOpen={showModal} onClose={handleCloseModal} title={editingOrder ? 'Edit Orderan' : 'Tambah Orderan'}>
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          <Input label="Tanggal" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <Input label="Nama Pelanggan" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} required />
          <Input label="Detail Orderan" value={form.orderan} onChange={(e) => setForm({ ...form, orderan: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Total Belanja" type="number" value={form.totalBelanja} onChange={(e) => setForm({ ...form, totalBelanja: e.target.value })} min="0" step="1000" required />
            <Input label="Modal" type="number" value={form.modal} onChange={(e) => setForm({ ...form, modal: e.target.value })} min="0" step="1000" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Status</label>
            <select
              className="w-full rounded border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              {ORDER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <Input label="Catatan" value={form.catatan} onChange={(e) => setForm({ ...form, catatan: e.target.value })} />
          <div className="flex justify-end gap-2 pt-2 border-t border-slate-600">
            <Button variant="ghost" onClick={handleCloseModal}>Batal</Button>
            <Button variant="teal" isLoading={saving} onClick={handleSave}>{editingOrder ? 'Simpan' : 'Tambah'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}