import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { booksApi } from '../../api/books';
import { authorsApi } from '../../api/authors';
import { categoriesApi } from '../../api/categories';
import type { AuthorDto, CategoryDto, BookDetailDto } from '../../types';
import toast from 'react-hot-toast';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { FiArrowLeft, FiUpload, FiX } from 'react-icons/fi';

export default function BookFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;
  const navigate = useNavigate();

  const [authors, setAuthors] = useState<AuthorDto[]>([]);
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: '',
    authorId: '',
    categoryId: '',
    description: '',
    regularPrice: '',
    discountPrice: '',
    stockCount: '0',
    isActive: true,
    removeImage: false,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    const load = async () => {
      const [authorsRes, catsRes] = await Promise.all([
        authorsApi.getActiveAuthors(),
        categoriesApi.getActiveCategories(),
      ]);
      setAuthors(authorsRes.data);
      setCategories(catsRes.data);

      if (isEditing) {
        const { data: book } = await booksApi.getBookFull(Number(id));
        setForm({
          title: book.title,
          authorId: book.authorId?.toString() ?? '',
          categoryId: book.categoryId?.toString() ?? '',
          description: book.description ?? '',
          regularPrice: book.regularPrice.toString(),
          discountPrice: book.discountPrice?.toString() ?? '',
          stockCount: book.stockCount.toString(),
          isActive: book.isActive,
          removeImage: false,
        });
        if (book.imageUrl) setImagePreview(book.imageUrl);
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setForm((f) => ({ ...f, removeImage: false }));
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setForm((f) => ({ ...f, removeImage: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEditing) {
        await booksApi.updateBook(Number(id), {
          title: form.title,
          authorId: form.authorId ? Number(form.authorId) : undefined,
          categoryId: form.categoryId ? Number(form.categoryId) : undefined,
          description: form.description || undefined,
          regularPrice: Number(form.regularPrice),
          discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
          stockCount: Number(form.stockCount),
          isActive: form.isActive,
          removeImage: form.removeImage,
          image: imageFile || undefined,
        });
        toast.success('Kitab yeniləndi');
      } else {
        await booksApi.createBook({
          title: form.title,
          authorId: form.authorId ? Number(form.authorId) : undefined,
          categoryId: form.categoryId ? Number(form.categoryId) : undefined,
          description: form.description || undefined,
          regularPrice: Number(form.regularPrice),
          discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
          stockCount: Number(form.stockCount),
          image: imageFile || undefined,
        });
        toast.success('Kitab yaradıldı');
      }
      navigate('/admin/books');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Xəta baş verdi');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl">
      <button onClick={() => navigate('/admin/books')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 mb-4">
        <FiArrowLeft className="h-4 w-4" />
        Geri
      </button>
      <h1 className="text-2xl font-bold mb-6">{isEditing ? 'Kitabı redaktə et' : 'Yeni kitab'}</h1>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ad *</label>
          <input
            className="input-field"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            maxLength={255}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Müəllif</label>
            <select className="input-field" value={form.authorId} onChange={(e) => setForm({ ...form, authorId: e.target.value })}>
              <option value="">Seçilməyib</option>
              {authors.map((a) => <option key={a.id} value={a.id}>{a.fullName}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kateqoriya</label>
            <select className="input-field" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
              <option value="">Seçilməyib</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Təsvir</label>
          <textarea
            className="input-field"
            rows={4}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Qiymət (₼) *</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              className="input-field"
              value={form.regularPrice}
              onChange={(e) => setForm({ ...form, regularPrice: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Endirimli qiymət</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              className="input-field"
              value={form.discountPrice}
              onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stok *</label>
            <input
              type="number"
              min="0"
              className="input-field"
              value={form.stockCount}
              onChange={(e) => setForm({ ...form, stockCount: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Şəkil</label>
          {imagePreview ? (
            <div className="relative inline-block">
              <img src={imagePreview} alt="Preview" className="h-32 w-24 object-cover rounded-lg" />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
              >
                <FiX className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center h-32 w-40 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary-400 transition-colors">
              <FiUpload className="h-6 w-6 text-gray-400 mb-1" />
              <span className="text-xs text-gray-500">Şəkil yüklə</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          )}
        </div>

        {isEditing && (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="isActive" className="text-sm text-gray-700">Aktiv</label>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? 'Saxlanılır...' : isEditing ? 'Yenilə' : 'Yarat'}
          </button>
          <button type="button" onClick={() => navigate('/admin/books')} className="btn-secondary">
            Ləğv et
          </button>
        </div>
      </form>
    </div>
  );
}
