using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BookStoreBackend.WebApi.Controllers.Public;

[ApiController]
[Route("api/categories")]
public class CategoriesController : ControllerBase
{
    private readonly ICategoryService _categoryService;

    public CategoriesController(ICategoryService categoryService)
    {
        _categoryService = categoryService;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<CategoryDto>>> GetCategories(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 50)
    {
        var result = await _categoryService.GetAllCategoriesAsync(page, pageSize);
        return Ok(result);
    }

    [HttpGet("active")]
    public async Task<ActionResult<List<CategoryDto>>> GetActiveCategories()
    {
        var result = await _categoryService.GetActiveCategoriesAsync();
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<CategoryDto>> GetCategory(int id)
    {
        var result = await _categoryService.GetCategoryByIdAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }
}
