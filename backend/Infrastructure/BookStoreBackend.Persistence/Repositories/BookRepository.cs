using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Context;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Repositories;

public class BookRepository : IBookRepository
{
    private readonly BookContext _context;

    public BookRepository(BookContext context)
    {
        _context = context;
    }

    public async Task<(List<book> Items, int TotalCount)> GetFilteredAsync(
        int page, int pageSize, int? authorId, int? categoryId, decimal? minPrice, decimal? maxPrice)
    {
        var query = _context.books
            .Include(b => b.author)
            .Where(b => b.is_active == true);

        if (authorId.HasValue)
            query = query.Where(b => b.author_id == authorId.Value);
        if (categoryId.HasValue)
            query = query.Where(b => b.category_id == categoryId.Value);
        if (minPrice.HasValue)
            query = query.Where(b => (b.discount_price ?? b.regular_price) >= minPrice.Value);
        if (maxPrice.HasValue)
            query = query.Where(b => (b.discount_price ?? b.regular_price) <= maxPrice.Value);

        var totalCount = await query.CountAsync();
        var items = await query
            .OrderByDescending(b => b.created_at)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<book?> GetByIdWithRelationsAsync(int id)
    {
        return await _context.books
            .Include(b => b.author)
            .Include(b => b.category)
            .Where(b => b.is_active == true)
            .AsNoTracking()
            .FirstOrDefaultAsync(b => b.id == id);
    }

    public async Task<(List<book> Items, int TotalCount)> GetByAuthorAsync(int authorId, int excludeBookId, int page, int pageSize)
    {
        var query = _context.books
            .Include(b => b.author)
            .Where(b => b.author_id == authorId && b.id != excludeBookId && b.is_active == true);

        var totalCount = await query.CountAsync();
        var items = await query
            .OrderByDescending(b => b.created_at)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<(List<book> Items, int TotalCount)> GetByCategoryAsync(int categoryId, int excludeBookId, int page, int pageSize)
    {
        var query = _context.books
            .Include(b => b.author)
            .Where(b => b.category_id == categoryId && b.id != excludeBookId && b.is_active == true);

        var totalCount = await query.CountAsync();
        var items = await query
            .OrderByDescending(b => b.created_at)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<book?> GetByIdAsync(int id)
    {
        return await _context.books
            .Include(b => b.author)
            .Include(b => b.category)
            .FirstOrDefaultAsync(b => b.id == id);
    }

    public async Task<(List<book> Items, int TotalCount)> GetAllAsync(int page, int pageSize)
    {
        var query = _context.books
            .Include(b => b.author)
            .Include(b => b.category);

        var totalCount = await query.CountAsync();
        var items = await query
            .OrderByDescending(b => b.created_at)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .AsNoTracking()
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task<book> CreateAsync(book entity)
    {
        _context.books.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task UpdateAsync(book entity)
    {
        _context.books.Update(entity);
        await _context.SaveChangesAsync();
    }
}
