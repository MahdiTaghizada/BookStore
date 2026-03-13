using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Context;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Repositories;

public class AdminRepository : IAdminRepository
{
    private readonly BookContext _context;

    public AdminRepository(BookContext context)
    {
        _context = context;
    }

    public async Task<admin?> GetByUsernameAsync(string username)
    {
        return await _context.admins
            .AsNoTracking()
            .FirstOrDefaultAsync(a => a.username == username);
    }

    public async Task UpdateLastLoginAsync(int adminId)
    {
        var entity = await _context.admins.FindAsync(adminId);
        if (entity != null)
        {
            entity.last_login = DateTime.UtcNow;
            await _context.SaveChangesAsync();
        }
    }
}
