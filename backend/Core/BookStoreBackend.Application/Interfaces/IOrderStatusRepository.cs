using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Interfaces;

public interface IOrderStatusRepository
{
    Task<List<order_status>> GetAllAsync();
    Task<order_status?> GetByIdAsync(int id);
}
