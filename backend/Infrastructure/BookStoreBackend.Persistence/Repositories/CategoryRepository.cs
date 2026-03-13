using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Context;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Repositories;

public class CategoryRepository : ICategoryRepository
{
    private readonly BookContext _context;

    public CategoryRepository(BookContext context)
    {
        _context = context;
    }

    public async Task<List<category>> GetAllActiveAsync()
    {
        return await _context.categories
            .Where(c => c.is_active)
            .OrderBy(c => c.name)
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<(List<category> Items, int TotalCount)> GetAllAsync(int page, int pageSize)
    {
        var query = _context.categories.AsQueryable();
        var totalCount = await query.CountAsync();
        var items = await query
            .OrderBy(c => c.name)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<category?> GetByIdAsync(int id)
    {
        return await _context.categories.FirstOrDefaultAsync(c => c.id == id);
    }

    public async Task<category> CreateAsync(category entity)
    {
        _context.categories.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(category entity)
    {
        _context.categories.Update(entity);
        await _context.SaveChangesAsync();
    }
}
