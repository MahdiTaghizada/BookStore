import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { booksApi } from '../../api/books';
import type { BookListDto, BookFilterDto, PagedResult } from '../../types';
import BookCard from '../../components/public/BookCard';
import BookFilter from '../../components/public/BookFilter';
import Pagination from '../../components/ui/Pagination';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EmptyState from '../../components/ui/EmptyState';

export default function BooksPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState<PagedResult<BookListDto> | null>(null);
  const [loading, setLoading] = useState(true);

  const filter: BookFilterDto = {
    authorId: searchParams.get('authorId') ? Number(searchParams.get('authorId')) : undefined,
    categoryId: searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    page: Number(searchParams.get('page')) || 1,
    pageSize: 24,
  };

  useEffect(() => {
    setLoading(true);
    booksApi.getBooks(filter).then((r) => setData(r.data)).finally(() => setLoading(false));
  }, [searchParams.toString()]);

  const updateFilter = (newFilter: BookFilterDto) => {
    const params = new URLSearchParams();
    if (newFilter.authorId) params.set('authorId', String(newFilter.authorId));
    if (newFilter.categoryId) params.set('categoryId', String(newFilter.categoryId));
    if (newFilter.minPrice) params.set('minPrice', String(newFilter.minPrice));
    if (newFilter.maxPrice) params.set('maxPrice', String(newFilter.maxPrice));
    if (newFilter.page && newFilter.page > 1) params.set('page', String(newFilter.page));
    setSearchParams(params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-6">Kitablar</h1>

      <BookFilter filter={filter} onChange={updateFilter} />

      {loading ? (
        <LoadingSpinner />
      ) : !data || data.items.length === 0 ? (
        <EmptyState message="Bu filtrlərə uyğun kitab tapılmadı." />
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">
            {data.totalItems} kitab tapıldı
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {data.items.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Pagination
            currentPage={data.currentPage}
            totalPages={data.totalPages}
            onPageChange={(page) => updateFilter({ ...filter, page })}
          />
        </>
      )}
    </div>
  );
}
