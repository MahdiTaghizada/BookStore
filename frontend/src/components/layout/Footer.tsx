import { FiBook, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <FiBook className="h-5 w-5 text-primary-600" />
            <span className="font-semibold">BookStore</span>
          </div>
          <p className="text-sm text-gray-500 flex items-center gap-1">
            &copy; {new Date().getFullYear()} BookStore. Bütün hüquqlar qorunur.
            <FiHeart className="h-3 w-3 text-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
