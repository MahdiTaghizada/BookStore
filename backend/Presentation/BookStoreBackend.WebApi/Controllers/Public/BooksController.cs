using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BookStoreBackend.WebApi.Controllers.Public;

[ApiController]
[Route("api/books")]
public class BooksController : ControllerBase
{
    private readonly IBookService _bookService;

    public BooksController(IBookService bookService)
    {
        _bookService = bookService;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<BookListDto>>> GetBooks([FromQuery] BookFilterDto filter)
    {
        if (filter.Page < 1) filter.Page = 1;
        if (filter.PageSize < 1 || filter.PageSize > 100) filter.PageSize = 50;

        var result = await _bookService.GetBooksAsync(filter);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<BookDetailDto>> GetBook(int id,
        [FromQuery] int relatedPage = 1,
        [FromQuery] int relatedPageSize = 10)
    {
        if (relatedPageSize < 1 || relatedPageSize > 20) relatedPageSize = 10;

        var result = await _bookService.GetBookDetailAsync(id, relatedPage, relatedPageSize);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpGet("all")]
    public async Task<ActionResult<PagedResult<BookListDto>>> GetAllBooks(
        [FromQuery] int page = 1, [FromQuery] int pageSize = 50)
    {
        if (page < 1) page = 1;
        if (pageSize < 1 || pageSize > 100) pageSize = 50;

        var result = await _bookService.GetAllBooksAdminAsync(page, pageSize);
        return Ok(result);
    }

    [HttpGet("all/{id:int}")]
    public async Task<ActionResult<BookDetailDto>> GetBookFull(int id)
    {
        var result = await _bookService.GetBookForAdminAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }
}
