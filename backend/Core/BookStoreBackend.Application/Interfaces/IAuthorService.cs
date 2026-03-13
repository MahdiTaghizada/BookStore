using BookStoreBackend.Application.DTOs;

namespace BookStoreBackend.Application.Interfaces;

public interface IAuthorService
{
    Task<List<AuthorDto>> GetActiveAuthorsAsync();
    Task<PagedResult<AuthorDto>> GetAllAuthorsAsync(int page, int pageSize);
    Task<AuthorDto?> GetAuthorByIdAsync(int id);
    Task<AuthorDto> CreateAuthorAsync(CreateAuthorDto dto);
    Task<AuthorDto?> UpdateAuthorAsync(int id, UpdateAuthorDto dto);
    Task<bool> SoftDeleteAuthorAsync(int id);
}
