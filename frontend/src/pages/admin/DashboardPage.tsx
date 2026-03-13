import { useEffect, useState } from 'react';
import { booksApi } from '../../api/books';
import { ordersApi } from '../../api/orders';
import { authorsApi } from '../../api/authors';
import { categoriesApi } from '../../api/categories';
import { FiBook, FiShoppingCart, FiUsers, FiTag } from 'react-icons/fi';

interface Stat {
  label: string;
  value: number;
  icon: typeof FiBook;
  color: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stat[]>([]);

  useEffect(() => {
    Promise.all([
      booksApi.getAllBooks(1, 1),
      ordersApi.getOrders(1, 1),
      authorsApi.getAuthors(1, 1),
      categoriesApi.getCategories(1, 1),
    ]).then(([books, orders, authors, categories]) => {
      setStats([
        { label: 'Kitablar', value: books.data.totalItems, icon: FiBook, color: 'bg-blue-500' },
        { label: 'Sifarişlər', value: orders.data.totalItems, icon: FiShoppingCart, color: 'bg-green-500' },
        { label: 'Müəlliflər', value: authors.data.totalItems, icon: FiUsers, color: 'bg-purple-500' },
        { label: 'Kateqoriyalar', value: categories.data.totalItems, icon: FiTag, color: 'bg-orange-500' },
      ]);
    });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">İdarəetmə Paneli</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="flex items-center gap-4">
              <div className={`${stat.color} p-3 rounded-xl text-white`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
