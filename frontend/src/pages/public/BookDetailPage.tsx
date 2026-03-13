import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { booksApi } from '../../api/books';
import type { BookDetailDto } from '../../types';
import BookCard from '../../components/public/BookCard';
import OrderModal from '../../components/public/OrderModal';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { FiShoppingCart, FiArrowLeft, FiUser, FiTag, FiCalendar, FiInfo } from 'react-icons/fi';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [book, setBook] = useState<BookDetailDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderOpen, setOrderOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!id || Number.isNaN(Number(id))) {
      setBook(null);
      setErrorMessage('Kitab məlumatı düzgün tapılmadı.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setBook(null);

    booksApi
      .getBookDetail(Number(id))
      .then((r) => setBook(r.data))
      .catch((error) => {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          setErrorMessage('Axtardığınız kitab tapılmadı.');
          return;
        }

        setErrorMessage('Kitab səhifəsi yüklənmədi. Zəhmət olmasa yenidən cəhd edin.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!book) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">{errorMessage ?? 'Kitab tapılmadı'}</h2>
        <Link to="/books" className="btn-primary">Kitablara qayıt</Link>
      </div>
    );
  }

  const hasDiscount = book.discountPrice != null && book.discountPrice < book.regularPrice;
  const finalPrice = book.discountPrice ?? book.regularPrice;
  const sameAuthorBooks = book.booksBySameAuthor?.items ?? [];
  const sameCategoryBooks = book.booksInSameCategory?.items ?? [];
  const hasRecommendations = sameAuthorBooks.length > 0 || sameCategoryBooks.length > 0;
  const createdAtLabel = book.createdAt
    ? new Date(book.createdAt).toLocaleDateString('az-AZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/books" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 mb-6">
        <FiArrowLeft className="h-4 w-4" />
        Kitablara qayıt
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="aspect-[3/4] bg-gray-100 rounded-2xl overflow-hidden">
          {book.imageUrl ? (
            <img src={book.imageUrl} alt={book.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300">
              <svg className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{book.title}</h1>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            {book.authorName && (
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                <FiUser className="h-3.5 w-3.5" />
                {book.authorName}
              </span>
            )}
            {book.categoryName && (
              <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm">
                <FiTag className="h-3.5 w-3.5" />
                {book.categoryName}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            {hasDiscount ? (
              <>
                <span className="text-3xl font-bold text-red-600">{finalPrice.toFixed(2)} ₼</span>
                <span className="text-xl text-gray-400 line-through">{book.regularPrice.toFixed(2)} ₼</span>
                <span className="bg-red-100 text-red-700 text-sm font-bold px-2 py-0.5 rounded">
                  -{Math.round(((book.regularPrice - book.discountPrice!) / book.regularPrice) * 100)}%
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-gray-900">{book.regularPrice.toFixed(2)} ₼</span>
            )}
          </div>

          {/* Stock */}
          <div className="mb-6">
            {book.stockCount > 0 ? (
              <span className="text-sm text-green-600 font-medium">Stokda var ({book.stockCount} ədəd)</span>
            ) : (
              <span className="text-sm text-red-600 font-medium">Stokda yoxdur</span>
            )}
          </div>

          {/* Order button */}
          <button
            onClick={() => setOrderOpen(true)}
            disabled={book.stockCount <= 0}
            className="btn-primary text-lg px-8 py-3 gap-2 w-full sm:w-auto"
          >
            <FiShoppingCart className="h-5 w-5" />
            Sifariş ver
          </button>

          {/* Description */}
          {book.description && (
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Təsvir</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{book.description}</p>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
                <FiInfo className="h-4 w-4" />
                Kitab haqqında
              </div>
              <p className="text-sm text-gray-600">
                Kateqoriya: <span className="font-medium text-gray-900">{book.categoryName ?? 'Göstərilməyib'}</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Müəllif: <span className="font-medium text-gray-900">{book.authorName ?? 'Göstərilməyib'}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
                <FiCalendar className="h-4 w-4" />
                Əlavə məlumat
              </div>
              <p className="text-sm text-gray-600">
                Əlavə olunma tarixi: <span className="font-medium text-gray-900">{createdAtLabel ?? 'Göstərilməyib'}</span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Mövcud say: <span className="font-medium text-gray-900">{book.stockCount} ədəd</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related: Same author */}
      {sameAuthorBooks.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold mb-6">Eyni müəllifin kitabları</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {sameAuthorBooks.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      )}

      {/* Related: Same category */}
      {sameCategoryBooks.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold mb-6">Eyni kateqoriyadan kitablar</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {sameCategoryBooks.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      )}

      {!hasRecommendations && (
        <section className="mt-16 rounded-3xl border border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center">
          <h2 className="text-xl font-bold text-gray-900">Hələ tövsiyə yoxdur</h2>
          <p className="mt-2 text-sm text-gray-600">
            Bu kitab üçün eyni müəllifdən və ya eyni kateqoriyadan başqa aktiv kitab tapılmadı.
          </p>
        </section>
      )}

      {/* Order Modal */}
      <OrderModal book={book} open={orderOpen} onClose={() => setOrderOpen(false)} />
    </div>
  );
}
