using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Interfaces;

public interface IOrderRepository
{
    Task<(List<order> Items, int TotalCount)> GetAllAsync(int page, int pageSize, int? statusId = null);
    Task<order?> GetByIdAsync(int id);
    Task<order> CreateAsync(order entity);
    Task UpdateAsync(order entity);
}
