using Microsoft.AspNetCore.Http;

namespace BookStoreBackend.Application.DTOs;

public class BookListDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public decimal RegularPrice { get; set; }
    public decimal? DiscountPrice { get; set; }
    public string? ImageUrl { get; set; }
    public string? AuthorName { get; set; }
}

public class BookDetailDto
{
    public int Id { get; set; }
    public string Title { get; set; } = null!;
    public int? AuthorId { get; set; }
    public string? AuthorName { get; set; }
    public int? CategoryId { get; set; }
    public string? CategoryName { get; set; }
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public decimal RegularPrice { get; set; }
    public decimal? DiscountPrice { get; set; }
    public int StockCount { get; set; }
    public bool IsActive { get; set; }
    public DateTime? CreatedAt { get; set; }
    public PagedResult<BookListDto> BooksBySameAuthor { get; set; } = null!;
    public PagedResult<BookListDto> BooksInSameCategory { get; set; } = null!;
}

public class CreateBookDto
{
    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.MaxLength(255)]
    public string Title { get; set; } = null!;

    public int? AuthorId { get; set; }
    public int? CategoryId { get; set; }
    public string? Description { get; set; }
    public IFormFile? Image { get; set; }

    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.Range(0.01, double.MaxValue)]
    public decimal RegularPrice { get; set; }

    [System.ComponentModel.DataAnnotations.Range(0.01, double.MaxValue)]
    public decimal? DiscountPrice { get; set; }

    [System.ComponentModel.DataAnnotations.Range(0, int.MaxValue)]
    public int StockCount { get; set; }
}

public class UpdateBookDto
{
    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.MaxLength(255)]
    public string Title { get; set; } = null!;

    public int? AuthorId { get; set; }
    public int? CategoryId { get; set; }
    public string? Description { get; set; }
    public IFormFile? Image { get; set; }
    public bool RemoveImage { get; set; } = false;

    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.Range(0.01, double.MaxValue)]
    public decimal RegularPrice { get; set; }

    [System.ComponentModel.DataAnnotations.Range(0.01, double.MaxValue)]
    public decimal? DiscountPrice { get; set; }

    [System.ComponentModel.DataAnnotations.Range(0, int.MaxValue)]
    public int StockCount { get; set; }

    public bool IsActive { get; set; } = true;
}

public class BookFilterDto
{
    public int? AuthorId { get; set; }
    public int? CategoryId { get; set; }
    public decimal? MinPrice { get; set; }
    public decimal? MaxPrice { get; set; }
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 50;
}
