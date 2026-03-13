using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BookStoreBackend.WebApi.Controllers.Admin;

[ApiController]
[Route("api/admin/authors")]
[Authorize(Roles = "Admin")]
public class AdminAuthorsController : ControllerBase
{
    private readonly IAuthorService _authorService;

    public AdminAuthorsController(IAuthorService authorService)
    {
        _authorService = authorService;
    }

    [HttpPost]
    public async Task<ActionResult<AuthorDto>> CreateAuthor([FromBody] CreateAuthorDto dto)
    {
        var result = await _authorService.CreateAuthorAsync(dto);
        return Created($"/api/authors/{result.Id}", result);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<AuthorDto>> UpdateAuthor(int id, [FromBody] UpdateAuthorDto dto)
    {
        var result = await _authorService.UpdateAuthorAsync(id, dto);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteAuthor(int id)
    {
        var result = await _authorService.SoftDeleteAuthorAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }
}
