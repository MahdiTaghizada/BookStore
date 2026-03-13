import { useEffect, useState } from 'react';
import { authorsApi } from '../../api/authors';
import { categoriesApi } from '../../api/categories';
import type { AuthorDto, CategoryDto, BookFilterDto } from '../../types';
import { FiFilter, FiX } from 'react-icons/fi';

interface Props {
  filter: BookFilterDto;
  onChange: (filter: BookFilterDto) => void;
}

export default function BookFilter({ filter, onChange }: Props) {
  const [authors, setAuthors] = useState<AuthorDto[]>([]);
  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    authorsApi.getActiveAuthors().then((r) => setAuthors(r.data));
    categoriesApi.getActiveCategories().then((r) => setCategories(r.data));
  }, []);

  const hasFilter = filter.authorId || filter.categoryId || filter.minPrice || filter.maxPrice;

  const clearFilters = () => {
    onChange({ page: 1, pageSize: filter.pageSize });
  };

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setOpen(!open)}
          className="btn-secondary text-sm gap-2"
        >
          <FiFilter className="h-4 w-4" />
          Filtrlər
        </button>
        {hasFilter && (
          <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1">
            <FiX className="h-4 w-4" />
            Təmizlə
          </button>
        )}
      </div>

      {open && (
        <div className="card p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Müəllif</label>
            <select
              className="input-field"
              value={filter.authorId ?? ''}
              onChange={(e) => onChange({ ...filter, authorId: e.target.value ? Number(e.target.value) : undefined, page: 1 })}
            >
              <option value="">Hamısı</option>
              {authors.map((a) => (
                <option key={a.id} value={a.id}>{a.fullName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Kateqoriya</label>
            <select
              className="input-field"
              value={filter.categoryId ?? ''}
              onChange={(e) => onChange({ ...filter, categoryId: e.target.value ? Number(e.target.value) : undefined, page: 1 })}
            >
              <option value="">Hamısı</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Min. Qiymət (₼)</label>
            <input
              type="number"
              className="input-field"
              placeholder="0"
              min={0}
              value={filter.minPrice ?? ''}
              onChange={(e) => onChange({ ...filter, minPrice: e.target.value ? Number(e.target.value) : undefined, page: 1 })}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Max. Qiymət (₼)</label>
            <input
              type="number"
              className="input-field"
              placeholder="999"
              min={0}
              value={filter.maxPrice ?? ''}
              onChange={(e) => onChange({ ...filter, maxPrice: e.target.value ? Number(e.target.value) : undefined, page: 1 })}
            />
          </div>
        </div>
      )}
    </div>
  );
}
