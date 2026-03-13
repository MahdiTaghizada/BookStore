using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Interfaces;

public interface IBookRepository
{
    Task<(List<book> Items, int TotalCount)> GetFilteredAsync(int page, int pageSize, int? authorId, int? categoryId, decimal? minPrice, decimal? maxPrice);
    Task<book?> GetByIdWithRelationsAsync(int id);
    Task<(List<book> Items, int TotalCount)> GetByAuthorAsync(int authorId, int excludeBookId, int page, int pageSize);
    Task<(List<book> Items, int TotalCount)> GetByCategoryAsync(int categoryId, int excludeBookId, int page, int pageSize);
    Task<book?> GetByIdAsync(int id);
    Task<(List<book> Items, int TotalCount)> GetAllAsync(int page, int pageSize);
    Task<book> CreateAsync(book entity);
    Task UpdateAsync(book entity);
}
