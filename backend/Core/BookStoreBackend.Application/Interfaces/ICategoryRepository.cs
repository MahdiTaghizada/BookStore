using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Interfaces;

public interface ICategoryRepository
{
    Task<List<category>> GetAllActiveAsync();
    Task<(List<category> Items, int TotalCount)> GetAllAsync(int page, int pageSize);
    Task<category?> GetByIdAsync(int id);
    Task<category> CreateAsync(category entity);
    Task UpdateAsync(category entity);
}
