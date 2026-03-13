using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Context;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Repositories;

public class OrderStatusRepository : IOrderStatusRepository
{
    private readonly BookContext _context;

    public OrderStatusRepository(BookContext context)
    {
        _context = context;
    }

    public async Task<List<order_status>> GetAllAsync()
    {
        return await _context.order_statuses
            .OrderBy(s => s.id)
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<order_status?> GetByIdAsync(int id)
    {
        return await _context.order_statuses
            .AsNoTracking()
            .FirstOrDefaultAsync(s => s.id == id);
    }
}
