using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Interfaces;

public interface IAdminRepository
{
    Task<admin?> GetByUsernameAsync(string username);
    Task UpdateLastLoginAsync(int adminId);
}
