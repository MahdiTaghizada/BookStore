using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Services;

public class CategoryService : ICategoryService
{
    private readonly ICategoryRepository _categoryRepo;

    public CategoryService(ICategoryRepository categoryRepo)
    {
        _categoryRepo = categoryRepo;
    }

    public async Task<List<CategoryDto>> GetActiveCategoriesAsync()
    {
        var categories = await _categoryRepo.GetAllActiveAsync();
        return categories.Select(c => new CategoryDto
        {
            Id = c.id,
            Name = c.name,
            IsActive = c.is_active
        }).ToList();
    }

    public async Task<PagedResult<CategoryDto>> GetAllCategoriesAsync(int page, int pageSize)
    {
        var (items, total) = await _categoryRepo.GetAllAsync(page, pageSize);
        var dtos = items.Select(c => new CategoryDto
        {
            Id = c.id,
            Name = c.name,
            IsActive = c.is_active
        }).ToList();
        return PagedResult<CategoryDto>.Create(dtos, total, page, pageSize);
    }

    public async Task<CategoryDto?> GetCategoryByIdAsync(int id)
    {
        var entity = await _categoryRepo.GetByIdAsync(id);
        if (entity == null) return null;
        return new CategoryDto { Id = entity.id, Name = entity.name, IsActive = entity.is_active };
    }

    public async Task<CategoryDto> CreateCategoryAsync(CreateCategoryDto dto)
    {
        var entity = new category { name = dto.Name, is_active = true };
        var created = await _categoryRepo.CreateAsync(entity);
        return new CategoryDto { Id = created.id, Name = created.name, IsActive = created.is_active };
    }

    public async Task<CategoryDto?> UpdateCategoryAsync(int id, UpdateCategoryDto dto)
    {
        var entity = await _categoryRepo.GetByIdAsync(id);
        if (entity == null) return null;

        entity.name = dto.Name;
        entity.is_active = dto.IsActive;
        await _categoryRepo.UpdateAsync(entity);
        return new CategoryDto { Id = entity.id, Name = entity.name, IsActive = entity.is_active };
    }

    public async Task<bool> SoftDeleteCategoryAsync(int id)
    {
        var entity = await _categoryRepo.GetByIdAsync(id);
        if (entity == null) return false;

        entity.is_active = false;
        await _categoryRepo.UpdateAsync(entity);
        return true;
    }
}
