import { Link } from 'react-router-dom';
import type { BookListDto } from '../../types';

export default function BookCard({ book }: { book: BookListDto }) {
  const hasDiscount = book.discountPrice != null && book.discountPrice < book.regularPrice;

  return (
    <Link to={`/books/${book.id}`} className="card group hover:shadow-md transition-shadow duration-300">
      <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
        {book.imageUrl ? (
          <img
            src={book.imageUrl}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        )}
        {hasDiscount && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
            -{Math.round(((book.regularPrice - book.discountPrice!) / book.regularPrice) * 100)}%
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-gray-900 line-clamp-2 text-sm leading-snug mb-1 group-hover:text-primary-600 transition-colors">
          {book.title}
        </h3>
        {book.authorName && (
          <p className="text-xs text-gray-500 mb-2">{book.authorName}</p>
        )}
        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-base font-bold text-red-600">{book.discountPrice!.toFixed(2)} ₼</span>
              <span className="text-sm text-gray-400 line-through">{book.regularPrice.toFixed(2)} ₼</span>
            </>
          ) : (
            <span className="text-base font-bold text-gray-900">{book.regularPrice.toFixed(2)} ₼</span>
          )}
        </div>
      </div>
    </Link>
  );
}
