using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Context;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Repositories;

public class AuthorRepository : IAuthorRepository
{
    private readonly BookContext _context;

    public AuthorRepository(BookContext context)
    {
        _context = context;
    }

    public async Task<List<author>> GetAllActiveAsync()
    {
        return await _context.authors
            .Where(a => a.is_active)
            .OrderBy(a => a.full_name)
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<(List<author> Items, int TotalCount)> GetAllAsync(int page, int pageSize)
    {
        var query = _context.authors.AsQueryable();
        var totalCount = await query.CountAsync();
        var items = await query
            .OrderBy(a => a.full_name)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<author?> GetByIdAsync(int id)
    {
        return await _context.authors.FirstOrDefaultAsync(a => a.id == id);
    }

    public async Task<author> CreateAsync(author entity)
    {
        _context.authors.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(author entity)
    {
        _context.authors.Update(entity);
        await _context.SaveChangesAsync();
    }
}
