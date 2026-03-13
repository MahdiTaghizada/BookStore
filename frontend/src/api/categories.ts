import api from './client';
import type {
  CategoryDto,
  CreateCategoryDto,
  UpdateCategoryDto,
  PagedResult,
} from '../types';

export const categoriesApi = {
  getCategories: (page = 1, pageSize = 50) =>
    api.get<PagedResult<CategoryDto>>('/categories', { params: { page, pageSize } }),

  getActiveCategories: () => api.get<CategoryDto[]>('/categories/active'),

  getCategory: (id: number) => api.get<CategoryDto>(`/categories/${id}`),

  // Admin
  createCategory: (dto: CreateCategoryDto) =>
    api.post<CategoryDto>('/admin/categories', dto),

  updateCategory: (id: number, dto: UpdateCategoryDto) =>
    api.put<CategoryDto>(`/admin/categories/${id}`, dto),

  deleteCategory: (id: number) => api.delete(`/admin/categories/${id}`),
};
