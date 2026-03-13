using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Entities;

namespace BookStoreBackend.Application.Services;

public class BookService : IBookService
{
    private readonly IBookRepository _bookRepo;
    private readonly IFileService _fileService;

    public BookService(IBookRepository bookRepo, IFileService fileService)
    {
        _bookRepo = bookRepo;
        _fileService = fileService;
    }

    public async Task<PagedResult<BookListDto>> GetBooksAsync(BookFilterDto filter)
    {
        var (items, total) = await _bookRepo.GetFilteredAsync(
            filter.Page, filter.PageSize,
            filter.AuthorId, filter.CategoryId,
            filter.MinPrice, filter.MaxPrice);

        var dtos = items.Select(MapToListDto).ToList();
        return PagedResult<BookListDto>.Create(dtos, total, filter.Page, filter.PageSize);
    }

    public async Task<BookDetailDto?> GetBookDetailAsync(int id, int relatedPage = 1, int relatedPageSize = 10)
    {
        var book = await _bookRepo.GetByIdWithRelationsAsync(id);
        if (book == null) return null;

        var sameAuthor = book.author_id.HasValue
            ? await _bookRepo.GetByAuthorAsync(book.author_id.Value, book.id, relatedPage, relatedPageSize)
            : (Items: new List<book>(), TotalCount: 0);

        var sameCategory = book.category_id.HasValue
            ? await _bookRepo.GetByCategoryAsync(book.category_id.Value, book.id, relatedPage, relatedPageSize)
            : (Items: new List<book>(), TotalCount: 0);

        return new BookDetailDto
        {
            Id = book.id,
            Title = book.title,
            AuthorId = book.author_id,
            AuthorName = book.author?.full_name,
            CategoryId = book.category_id,
            CategoryName = book.category?.name,
            Description = book.description,
            ImageUrl = book.image_url,
            RegularPrice = book.regular_price,
            DiscountPrice = book.discount_price,
            StockCount = book.stock_count ?? 0,
            IsActive = book.is_active ?? true,
            CreatedAt = book.created_at,
            BooksBySameAuthor = PagedResult<BookListDto>.Create(
                sameAuthor.Items.Select(MapToListDto).ToList(),
                sameAuthor.TotalCount, relatedPage, relatedPageSize),
            BooksInSameCategory = PagedResult<BookListDto>.Create(
                sameCategory.Items.Select(MapToListDto).ToList(),
                sameCategory.TotalCount, relatedPage, relatedPageSize)
        };
    }

    public async Task<PagedResult<BookListDto>> GetAllBooksAdminAsync(int page, int pageSize)
    {
        var (items, total) = await _bookRepo.GetAllAsync(page, pageSize);
        var dtos = items.Select(MapToListDto).ToList();
        return PagedResult<BookListDto>.Create(dtos, total, page, pageSize);
    }

    public async Task<BookDetailDto?> GetBookForAdminAsync(int id)
    {
        var book = await _bookRepo.GetByIdAsync(id);
        if (book == null) return null;

        return new BookDetailDto
        {
            Id = book.id,
            Title = book.title,
            AuthorId = book.author_id,
            AuthorName = book.author?.full_name,
            CategoryId = book.category_id,
            CategoryName = book.category?.name,
            Description = book.description,
            ImageUrl = book.image_url,
            RegularPrice = book.regular_price,
            DiscountPrice = book.discount_price,
            StockCount = book.stock_count ?? 0,
            IsActive = book.is_active ?? true,
            CreatedAt = book.created_at,
            BooksBySameAuthor = PagedResult<BookListDto>.Create(new(), 0, 1, 10),
            BooksInSameCategory = PagedResult<BookListDto>.Create(new(), 0, 1, 10)
        };
    }

    public async Task<BookDetailDto> CreateBookAsync(CreateBookDto dto)
    {
        string? imageUrl = null;
        if (dto.Image != null)
        {
            using var stream = dto.Image.OpenReadStream();
            imageUrl = await _fileService.UploadAsync(stream, dto.Image.FileName, dto.Image.ContentType);
        }

        var entity = new book
        {
            title = dto.Title,
            author_id = dto.AuthorId,
            category_id = dto.CategoryId,
            description = dto.Description,
            image_url = imageUrl,
            regular_price = dto.RegularPrice,
            discount_price = dto.DiscountPrice,
            stock_count = dto.StockCount,
            is_active = true,
            created_at = DateTime.UtcNow
        };

        var created = await _bookRepo.CreateAsync(entity);
        return (await GetBookForAdminAsync(created.id))!;
    }

    public async Task<BookDetailDto?> UpdateBookAsync(int id, UpdateBookDto dto)
    {
        var entity = await _bookRepo.GetByIdAsync(id);
        if (entity == null) return null;

        if (dto.Image != null)
        {
            if (!string.IsNullOrWhiteSpace(entity.image_url))
                await _fileService.DeleteAsync(entity.image_url);

            using var stream = dto.Image.OpenReadStream();
            entity.image_url = await _fileService.UploadAsync(stream, dto.Image.FileName, dto.Image.ContentType);
        }
        else if (dto.RemoveImage && !string.IsNullOrWhiteSpace(entity.image_url))
        {
            await _fileService.DeleteAsync(entity.image_url);
            entity.image_url = null;
        }

        entity.title = dto.Title;
        entity.author_id = dto.AuthorId;
        entity.category_id = dto.CategoryId;
        entity.description = dto.Description;
        entity.regular_price = dto.RegularPrice;
        entity.discount_price = dto.DiscountPrice;
        entity.stock_count = dto.StockCount;
        entity.is_active = dto.IsActive;

        await _bookRepo.UpdateAsync(entity);
        return await GetBookForAdminAsync(id);
    }

    public async Task<bool> SoftDeleteBookAsync(int id)
    {
        var entity = await _bookRepo.GetByIdAsync(id);
        if (entity == null) return false;

        entity.is_active = false;
        await _bookRepo.UpdateAsync(entity);
        return true;
    }

    private static BookListDto MapToListDto(book b) => new()
    {
        Id = b.id,
        Title = b.title,
        RegularPrice = b.regular_price,
        DiscountPrice = b.discount_price,
        ImageUrl = b.image_url,
        AuthorName = b.author?.full_name
    };
}
