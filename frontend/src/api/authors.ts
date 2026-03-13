import api from './client';
import type {
  AuthorDto,
  CreateAuthorDto,
  UpdateAuthorDto,
  PagedResult,
} from '../types';

export const authorsApi = {
  getAuthors: (page = 1, pageSize = 50) =>
    api.get<PagedResult<AuthorDto>>('/authors', { params: { page, pageSize } }),

  getActiveAuthors: () => api.get<AuthorDto[]>('/authors/active'),

  getAuthor: (id: number) => api.get<AuthorDto>(`/authors/${id}`),

  // Admin
  createAuthor: (dto: CreateAuthorDto) =>
    api.post<AuthorDto>('/admin/authors', dto),

  updateAuthor: (id: number, dto: UpdateAuthorDto) =>
    api.put<AuthorDto>(`/admin/authors/${id}`, dto),

  deleteAuthor: (id: number) => api.delete(`/admin/authors/${id}`),
};
