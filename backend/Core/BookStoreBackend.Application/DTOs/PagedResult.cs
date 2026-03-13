namespace BookStoreBackend.Application.DTOs;

public class PagedResult<T>
{
    public List<T> Items { get; set; } = new();
    public int CurrentPage { get; set; }
    public int TotalPages { get; set; }
    public int TotalItems { get; set; }
    public int PageSize { get; set; }

    public static PagedResult<T> Create(List<T> items, int totalItems, int page, int pageSize)
    {
        return new PagedResult<T>
        {
            Items = items,
            TotalItems = totalItems,
            CurrentPage = page,
            PageSize = pageSize,
            TotalPages = (int)Math.Ceiling(totalItems / (double)pageSize)
        };
    }
}
