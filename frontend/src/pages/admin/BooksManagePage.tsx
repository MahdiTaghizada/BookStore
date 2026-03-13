import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { booksApi } from '../../api/books';
import type { BookListDto, PagedResult } from '../../types';
import Pagination from '../../components/ui/Pagination';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EmptyState from '../../components/ui/EmptyState';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function BooksManagePage() {
  const [data, setData] = useState<PagedResult<BookListDto> | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchBooks = (p: number) => {
    setLoading(true);
    booksApi.getAllBooks(p, 20).then((r) => {
      setData(r.data);
      setPage(p);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { fetchBooks(1); }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`"${title}" kitabını silmək istəyirsiniz?`)) return;
    try {
      await booksApi.deleteBook(id);
      toast.success('Kitab silindi');
      fetchBooks(page);
    } catch {
      toast.error('Silinə bilmədi');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Kitablar</h1>
        <Link to="/admin/books/new" className="btn-primary text-sm gap-2">
          <FiPlus className="h-4 w-4" />
          Yeni kitab
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message="Hələ kitab yoxdur." />
      ) : (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <th className="px-4 py-3">Şəkil</th>
                    <th className="px-4 py-3">Ad</th>
                    <th className="px-4 py-3">Müəllif</th>
                    <th className="px-4 py-3">Qiymət</th>
                    <th className="px-4 py-3 text-right">Əməliyyat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {data.items.map((book) => (
                    <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="h-12 w-9 rounded bg-gray-100 overflow-hidden">
                          {book.imageUrl ? (
                            <img src={book.imageUrl} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center text-gray-300 text-xs">?</div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium">{book.title}</td>
                      <td className="px-4 py-3 text-gray-500">{book.authorName || '—'}</td>
                      <td className="px-4 py-3">
                        {book.discountPrice != null ? (
                          <div>
                            <span className="font-medium text-red-600">{book.discountPrice.toFixed(2)} ₼</span>
                            <span className="text-xs text-gray-400 line-through ml-1">{book.regularPrice.toFixed(2)} ₼</span>
                          </div>
                        ) : (
                          <span className="font-medium">{book.regularPrice.toFixed(2)} ₼</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            to={`/admin/books/${book.id}/edit`}
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                          >
                            <FiEdit2 className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(book.id, book.title)}
                            className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                          >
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
          <Pagination currentPage={data.currentPage} totalPages={data.totalPages} onPageChange={fetchBooks} />
        </>
      )}
    </div>
  );
}
