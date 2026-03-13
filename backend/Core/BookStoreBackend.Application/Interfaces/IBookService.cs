using BookStoreBackend.Application.DTOs;

namespace BookStoreBackend.Application.Interfaces;

public interface IBookService
{
    Task<PagedResult<BookListDto>> GetBooksAsync(BookFilterDto filter);
    Task<BookDetailDto?> GetBookDetailAsync(int id, int relatedPage = 1, int relatedPageSize = 10);
    Task<PagedResult<BookListDto>> GetAllBooksAdminAsync(int page, int pageSize);
    Task<BookDetailDto?> GetBookForAdminAsync(int id);
    Task<BookDetailDto> CreateBookAsync(CreateBookDto dto);
    Task<BookDetailDto?> UpdateBookAsync(int id, UpdateBookDto dto);
    Task<bool> SoftDeleteBookAsync(int id);
}
