using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BookStoreBackend.WebApi.Controllers.Public;

[ApiController]
[Route("api/authors")]
public class AuthorsController : ControllerBase
{
    private readonly IAuthorService _authorService;

    public AuthorsController(IAuthorService authorService)
    {
        _authorService = authorService;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<AuthorDto>>> GetAuthors(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 50)
    {
        var result = await _authorService.GetAllAuthorsAsync(page, pageSize);
        return Ok(result);
    }

    [HttpGet("active")]
    public async Task<ActionResult<List<AuthorDto>>> GetActiveAuthors()
    {
        var result = await _authorService.GetActiveAuthorsAsync();
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AuthorDto>> GetAuthor(int id)
    {
        var result = await _authorService.GetAuthorByIdAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }
}
