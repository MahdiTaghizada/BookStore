import api from './client';
import type {
  BookListDto,
  BookDetailDto,
  BookFilterDto,
  CreateBookDto,
  UpdateBookDto,
  PagedResult,
} from '../types';

export const booksApi = {
  // Public
  getBooks: (filter: BookFilterDto) =>
    api.get<PagedResult<BookListDto>>('/books', { params: filter }),

  getBookDetail: (id: number, relatedPage = 1, relatedPageSize = 10) =>
    api.get<BookDetailDto>(`/books/${id}`, {
      params: { relatedPage, relatedPageSize },
    }),

  getAllBooks: (page = 1, pageSize = 50) =>
    api.get<PagedResult<BookListDto>>('/books/all', { params: { page, pageSize } }),

  getBookFull: (id: number) => api.get<BookDetailDto>(`/books/all/${id}`),

  // Admin
  createBook: (dto: CreateBookDto) => {
    const formData = new FormData();
    formData.append('Title', dto.title);
    formData.append('RegularPrice', String(dto.regularPrice));
    formData.append('StockCount', String(dto.stockCount));
    if (dto.authorId) formData.append('AuthorId', String(dto.authorId));
    if (dto.categoryId) formData.append('CategoryId', String(dto.categoryId));
    if (dto.description) formData.append('Description', dto.description);
    if (dto.discountPrice != null) formData.append('DiscountPrice', String(dto.discountPrice));
    if (dto.image) formData.append('Image', dto.image);
    return api.post<BookDetailDto>('/admin/books', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  updateBook: (id: number, dto: UpdateBookDto) => {
    const formData = new FormData();
    formData.append('Title', dto.title);
    formData.append('RegularPrice', String(dto.regularPrice));
    formData.append('StockCount', String(dto.stockCount));
    formData.append('IsActive', String(dto.isActive));
    formData.append('RemoveImage', String(dto.removeImage ?? false));
    if (dto.authorId) formData.append('AuthorId', String(dto.authorId));
    if (dto.categoryId) formData.append('CategoryId', String(dto.categoryId));
    if (dto.description) formData.append('Description', dto.description);
    if (dto.discountPrice != null) formData.append('DiscountPrice', String(dto.discountPrice));
    if (dto.image) formData.append('Image', dto.image);
    return api.put<BookDetailDto>(`/admin/books/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  deleteBook: (id: number) => api.delete(`/admin/books/${id}`),
};
