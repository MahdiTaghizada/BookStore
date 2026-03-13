using BookStoreBackend.Application.DTOs;

namespace BookStoreBackend.Application.Interfaces;

public interface IAuthService
{
    Task<TokenDto?> LoginAsync(LoginDto dto);
}
