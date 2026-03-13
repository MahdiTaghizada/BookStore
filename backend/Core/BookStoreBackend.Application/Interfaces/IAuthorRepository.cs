using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Interfaces;

public interface IAuthorRepository
{
    Task<List<author>> GetAllActiveAsync();
    Task<(List<author> Items, int TotalCount)> GetAllAsync(int page, int pageSize);
    Task<author?> GetByIdAsync(int id);
    Task<author> CreateAsync(author entity);
    Task UpdateAsync(author entity);
}
