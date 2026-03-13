import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { booksApi } from '../../api/books';
import { categoriesApi } from '../../api/categories';
import type { BookListDto, CategoryDto } from '../../types';
import BookCard from '../../components/public/BookCard';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { FiArrowRight } from 'react-icons/fi';

export default function HomePage() {
  const [books, setBooks] = useState<BookListDto[]>([]);
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      booksApi.getBooks({ page: 1, pageSize: 12 }),
      categoriesApi.getActiveCategories(),
    ]).then(([booksRes, catsRes]) => {
      setBooks(booksRes.data.items);
      setCategories(catsRes.data);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
              Ən yaxşı kitabları<br />
              <span className="text-primary-200">kəşf edin</span>
            </h1>
            <p className="text-lg text-primary-100 mb-8">
              Geniş kitab kolleksiyamızdan seçim edin, sevdiyiniz kitabı tapın və asanlıqla sifariş verin.
            </p>
            <Link to="/books" className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold px-6 py-3 rounded-xl hover:bg-primary-50 transition-colors">
              Kitablara bax
              <FiArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold mb-6">Kateqoriyalar</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/books?categoryId=${cat.id}`}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Latest Books */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Son əlavə olunan kitablar</h2>
          <Link to="/books" className="text-sm font-medium text-primary-600 hover:text-primary-800 flex items-center gap-1">
            Hamısını gör <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
