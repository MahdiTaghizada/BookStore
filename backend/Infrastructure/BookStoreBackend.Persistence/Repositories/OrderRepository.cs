using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Context;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Repositories;

public class OrderRepository : IOrderRepository
{
    private readonly BookContext _context;

    public OrderRepository(BookContext context)
    {
        _context = context;
    }

    public async Task<(List<order> Items, int TotalCount)> GetAllAsync(int page, int pageSize, int? statusId = null)
    {
        var query = _context.orders
            .Include(o => o.book)
            .Include(o => o.status)
            .AsQueryable();

        if (statusId.HasValue)
            query = query.Where(o => o.status_id == statusId.Value);

        var totalCount = await query.CountAsync();
        var items = await query
            .OrderByDescending(o => o.created_at)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<order?> GetByIdAsync(int id)
    {
        return await _context.orders
            .Include(o => o.book)
            .Include(o => o.status)
            .FirstOrDefaultAsync(o => o.id == id);
    }

    public async Task<order> CreateAsync(order entity)
    {
        _context.orders.Add(entity);
        await _context.SaveChangesAsync();

        return await _context.orders
            .Include(o => o.book)
            .Include(o => o.status)
            .AsNoTracking()
            .FirstAsync(o => o.id == entity.id);
    }

    public async Task UpdateAsync(order entity)
    {
        _context.orders.Update(entity);
        await _context.SaveChangesAsync();
    }
}
