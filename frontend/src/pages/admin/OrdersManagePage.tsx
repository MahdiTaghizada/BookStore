import { useEffect, useState } from 'react';
import { ordersApi } from '../../api/orders';
import type { OrderDto, OrderStatusDto, PagedResult } from '../../types';
import Pagination from '../../components/ui/Pagination';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EmptyState from '../../components/ui/EmptyState';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { FiEye } from 'react-icons/fi';

const statusColors: Record<string, string> = {
  yeni: 'bg-blue-100 text-blue-700',
  'təsdiqləndi': 'bg-yellow-100 text-yellow-800',
  'çatdırıldı': 'bg-green-100 text-green-700',
  'ləğv': 'bg-red-100 text-red-700',
};

export default function OrdersManagePage() {
  const [data, setData] = useState<PagedResult<OrderDto> | null>(null);
  const [statuses, setStatuses] = useState<OrderStatusDto[]>([]);
  const [page, setPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState<number | undefined>();
  const [loading, setLoading] = useState(true);
  const [detailOrder, setDetailOrder] = useState<OrderDto | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newStatusId, setNewStatusId] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);

  const fetchOrders = (p: number, statusId?: number) => {
    setLoading(true);
    ordersApi.getOrders(p, 20, statusId).then((r) => {
      setData(r.data);
      setPage(p);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    ordersApi.getStatuses().then((r) => setStatuses(r.data));
    fetchOrders(1);
  }, []);

  useEffect(() => { fetchOrders(1, filterStatus); }, [filterStatus]);

  const openDetail = (order: OrderDto) => {
    setDetailOrder(order);
    setNewStatusId(order.statusId);
    setModalOpen(true);
  };

  const handleUpdateStatus = async () => {
    if (!detailOrder) return;
    setSubmitting(true);
    try {
      const { data: updated } = await ordersApi.updateOrder(detailOrder.id, {
        statusId: newStatusId,
        customerNote: detailOrder.customerNote ?? undefined,
      });
      setDetailOrder(updated);
      toast.success('Status yeniləndi');
      fetchOrders(page, filterStatus);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Xəta baş verdi');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (d: string | null) => {
    if (!d) return '—';
    return new Date(d).toLocaleString('az-AZ', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-bold">Sifarişlər</h1>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Status:</span>
          <select
            className="input-field w-auto"
            value={filterStatus ?? ''}
            onChange={(e) => setFilterStatus(e.target.value ? Number(e.target.value) : undefined)}
          >
            <option value="">Hamısı</option>
            {statuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message="Hələ sifariş yoxdur." />
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Kitab</th>
                    <th className="px-4 py-3">Telefon</th>
                    <th className="px-4 py-3">Qiymət</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Tarix</th>
                    <th className="px-4 py-3 text-right">Bax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.items.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-500">#{order.id}</td>
                      <td className="px-4 py-3 font-medium max-w-[200px] truncate">{order.bookTitle || '—'}</td>
                      <td className="px-4 py-3">{order.customerPhone}</td>
                      <td className="px-4 py-3 font-medium">{order.finalPrice.toFixed(2)} ₼</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                          statusColors[order.statusName?.toLowerCase() ?? ''] ?? 'bg-gray-100 text-gray-700'
                        }`}>
                          {order.statusName ?? '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{formatDate(order.createdAt)}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => openDetail(order)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors">
                          <FiEye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination currentPage={data.currentPage} totalPages={data.totalPages} onPageChange={(p) => fetchOrders(p, filterStatus)} />
        </>
      )}

      {/* Detail Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={`Sifariş #${detailOrder?.id}`}>
        {detailOrder && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500">Kitab</p>
                <p className="font-medium">{detailOrder.bookTitle || '—'}</p>
              </div>
              <div>
                <p className="text-gray-500">Qiymət</p>
                <p className="font-medium">{detailOrder.finalPrice.toFixed(2)} ₼</p>
              </div>
              <div>
                <p className="text-gray-500">Telefon</p>
                <p className="font-medium">{detailOrder.customerPhone}</p>
              </div>
              <div>
                <p className="text-gray-500">Tarix</p>
                <p className="font-medium">{formatDate(detailOrder.createdAt)}</p>
              </div>
            </div>
            {detailOrder.customerNote && (
              <div className="text-sm">
                <p className="text-gray-500">Qeyd</p>
                <p className="bg-gray-50 rounded-lg px-3 py-2 mt-1">{detailOrder.customerNote}</p>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status dəyiş</label>
              <div className="flex gap-2">
                <select
                  className="input-field flex-1"
                  value={newStatusId}
                  onChange={(e) => setNewStatusId(Number(e.target.value))}
                >
                  {statuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <button
                  onClick={handleUpdateStatus}
                  disabled={submitting || newStatusId === detailOrder.statusId}
                  className="btn-primary text-sm"
                >
                  {submitting ? '...' : 'Yenilə'}
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
