import { useEffect, useState } from 'react';
import { categoriesApi } from '../../api/categories';
import type { CategoryDto, PagedResult } from '../../types';
import Pagination from '../../components/ui/Pagination';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EmptyState from '../../components/ui/EmptyState';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function CategoriesManagePage() {
  const [data, setData] = useState<PagedResult<CategoryDto> | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryDto | null>(null);
  const [formName, setFormName] = useState('');
  const [formActive, setFormActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = (p: number) => {
    setLoading(true);
    categoriesApi.getCategories(p, 20).then((r) => {
      setData(r.data);
      setPage(p);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { fetchCategories(1); }, []);

  const openCreate = () => {
    setEditingCategory(null);
    setFormName('');
    setFormActive(true);
    setModalOpen(true);
  };

  const openEdit = (category: CategoryDto) => {
    setEditingCategory(category);
    setFormName(category.name);
    setFormActive(category.isActive);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingCategory) {
        await categoriesApi.updateCategory(editingCategory.id, { name: formName, isActive: formActive });
        toast.success('Kateqoriya yeniləndi');
      } else {
        await categoriesApi.createCategory({ name: formName });
        toast.success('Kateqoriya yaradıldı');
      }
      setModalOpen(false);
      fetchCategories(page);
    } catch {
      toast.error('Xəta baş verdi');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`"${name}" kateqoriyasını silmək istəyirsiniz?`)) return;
    try {
      await categoriesApi.deleteCategory(id);
      toast.success('Kateqoriya silindi');
      fetchCategories(page);
    } catch {
      toast.error('Silinə bilmədi');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Kateqoriyalar</h1>
        <button onClick={openCreate} className="btn-primary text-sm gap-2">
          <FiPlus className="h-4 w-4" />
          Yeni kateqoriya
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message="Hələ kateqoriya yoxdur." />
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Ad</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Əməliyyat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.items.map((cat) => (
                    <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-500">{cat.id}</td>
                      <td className="px-4 py-3 font-medium">{cat.name}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                          cat.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {cat.isActive ? 'Aktiv' : 'Deaktiv'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEdit(cat)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors">
                            <FiEdit2 className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDelete(cat.id, cat.name)} className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
                            <FiTrash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination currentPage={data.currentPage} totalPages={data.totalPages} onPageChange={fetchCategories} />
        </>
      )}

      {/* Create/Edit Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingCategory ? 'Kateqoriyanı redaktə et' : 'Yeni kateqoriya'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ad *</label>
            <input
              className="input-field"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              required
              maxLength={100}
              autoFocus
            />
          </div>
          {editingCategory && (
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="catActive"
                checked={formActive}
                onChange={(e) => setFormActive(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <label htmlFor="catActive" className="text-sm text-gray-700">Aktiv</label>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? 'Saxlanılır...' : editingCategory ? 'Yenilə' : 'Yarat'}
            </button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Ləğv et</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
