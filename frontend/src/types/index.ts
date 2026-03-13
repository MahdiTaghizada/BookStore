// ── Pagination ──
export interface PagedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
}

// ── Auth ──
export interface LoginDto {
  username: string;
  password: string;
}

export interface TokenDto {
  token: string;
  expiration: string;
}

// ── Author ──
export interface AuthorDto {
  id: number;
  fullName: string;
  isActive: boolean;
}

export interface CreateAuthorDto {
  fullName: string;
}

export interface UpdateAuthorDto {
  fullName: string;
  isActive: boolean;
}

// ── Category ──
export interface CategoryDto {
  id: number;
  name: string;
  isActive: boolean;
}

export interface CreateCategoryDto {
  name: string;
}

export interface UpdateCategoryDto {
  name: string;
  isActive: boolean;
}

// ── Book ──
export interface BookListDto {
  id: number;
  title: string;
  regularPrice: number;
  discountPrice: number | null;
  imageUrl: string | null;
  authorName: string | null;
}

export interface BookDetailDto {
  id: number;
  title: string;
  authorId: number | null;
  authorName: string | null;
  categoryId: number | null;
  categoryName: string | null;
  description: string | null;
  imageUrl: string | null;
  regularPrice: number;
  discountPrice: number | null;
  stockCount: number;
  isActive: boolean;
  createdAt: string | null;
  booksBySameAuthor: PagedResult<BookListDto>;
  booksInSameCategory: PagedResult<BookListDto>;
}

export interface BookFilterDto {
  authorId?: number;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}

export interface CreateBookDto {
  title: string;
  authorId?: number;
  categoryId?: number;
  description?: string;
  image?: File;
  regularPrice: number;
  discountPrice?: number;
  stockCount: number;
}

export interface UpdateBookDto {
  title: string;
  authorId?: number;
  categoryId?: number;
  description?: string;
  image?: File;
  removeImage?: boolean;
  regularPrice: number;
  discountPrice?: number;
  stockCount: number;
  isActive: boolean;
}

// ── Order ──
export interface OrderDto {
  id: number;
  bookId: number | null;
  bookTitle: string | null;
  customerPhone: string;
  customerNote: string | null;
  finalPrice: number;
  statusId: number;
  statusName: string | null;
  createdAt: string | null;
}

export interface CreateOrderDto {
  bookId: number;
  customerPhone: string;
  customerNote?: string;
}

export interface UpdateOrderDto {
  customerNote?: string;
  statusId: number;
}

export interface OrderStatusDto {
  id: number;
  name: string;
}
