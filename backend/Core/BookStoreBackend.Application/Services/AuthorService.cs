using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Services;

public class AuthorService : IAuthorService
{
    private readonly IAuthorRepository _authorRepo;

    public AuthorService(IAuthorRepository authorRepo)
    {
        _authorRepo = authorRepo;
    }

    public async Task<List<AuthorDto>> GetActiveAuthorsAsync()
    {
        var authors = await _authorRepo.GetAllActiveAsync();
        return authors.Select(a => new AuthorDto
        {
            Id = a.id,
            FullName = a.full_name,
            IsActive = a.is_active
        }).ToList();
    }

    public async Task<PagedResult<AuthorDto>> GetAllAuthorsAsync(int page, int pageSize)
    {
        var (items, total) = await _authorRepo.GetAllAsync(page, pageSize);
        var dtos = items.Select(a => new AuthorDto
        {
            Id = a.id,
            FullName = a.full_name,
            IsActive = a.is_active
        }).ToList();
        return PagedResult<AuthorDto>.Create(dtos, total, page, pageSize);
    }

    public async Task<AuthorDto?> GetAuthorByIdAsync(int id)
    {
        var entity = await _authorRepo.GetByIdAsync(id);
        if (entity == null) return null;
        return new AuthorDto { Id = entity.id, FullName = entity.full_name, IsActive = entity.is_active };
    }

    public async Task<AuthorDto> CreateAuthorAsync(CreateAuthorDto dto)
    {
        var entity = new author { full_name = dto.FullName, is_active = true };
        var created = await _authorRepo.CreateAsync(entity);
        return new AuthorDto { Id = created.id, FullName = created.full_name, IsActive = created.is_active };
    }

    public async Task<AuthorDto?> UpdateAuthorAsync(int id, UpdateAuthorDto dto)
    {
        var entity = await _authorRepo.GetByIdAsync(id);
        if (entity == null) return null;

        entity.full_name = dto.FullName;
        entity.is_active = dto.IsActive;
        await _authorRepo.UpdateAsync(entity);
        return new AuthorDto { Id = entity.id, FullName = entity.full_name, IsActive = entity.is_active };
    }

    public async Task<bool> SoftDeleteAuthorAsync(int id)
    {
        var entity = await _authorRepo.GetByIdAsync(id);
        if (entity == null) return false;

        entity.is_active = false;
        await _authorRepo.UpdateAsync(entity);
        return true;
    }
}
