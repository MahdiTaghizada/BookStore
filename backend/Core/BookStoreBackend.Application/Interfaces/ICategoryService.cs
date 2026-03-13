using BookStoreBackend.Application.DTOs;

namespace BookStoreBackend.Application.Interfaces;

public interface ICategoryService
{
    Task<List<CategoryDto>> GetActiveCategoriesAsync();
    Task<PagedResult<CategoryDto>> GetAllCategoriesAsync(int page, int pageSize);
    Task<CategoryDto?> GetCategoryByIdAsync(int id);
    Task<CategoryDto> CreateCategoryAsync(CreateCategoryDto dto);
    Task<CategoryDto?> UpdateCategoryAsync(int id, UpdateCategoryDto dto);
    Task<bool> SoftDeleteCategoryAsync(int id);
}
