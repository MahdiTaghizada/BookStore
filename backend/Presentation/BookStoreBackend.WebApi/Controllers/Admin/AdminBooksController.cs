using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BookStoreBackend.WebApi.Controllers.Admin;

[ApiController]
[Route("api/admin/books")]
[Authorize(Roles = "Admin")]
public class AdminBooksController : ControllerBase
{
    private readonly IBookService _bookService;

    public AdminBooksController(IBookService bookService)
    {
        _bookService = bookService;
    }

    [HttpPost]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<BookDetailDto>> CreateBook([FromForm] CreateBookDto dto)
    {
        var result = await _bookService.CreateBookAsync(dto);
        return Created($"/api/books/all/{result.Id}", result);
    }

    [HttpPut("{id:int}")]
    [Consumes("multipart/form-data")]
    public async Task<ActionResult<BookDetailDto>> UpdateBook(int id, [FromForm] UpdateBookDto dto)
    {
        var result = await _bookService.UpdateBookAsync(id, dto);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteBook(int id)
    {
        var result = await _bookService.SoftDeleteBookAsync(id);
        if (!result) return NotFound();
        return NoContent();
    }
}
