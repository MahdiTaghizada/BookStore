using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using BookStoreBackend.Persistence.Entities;
using System.Text.RegularExpressions;

namespace BookStoreBackend.Application.Services;

public class OrderService : IOrderService
{
    private static readonly Regex AzPhoneRegex = new("^\\+994 \\d{2} \\d{3} \\d{2} \\d{2}$", RegexOptions.Compiled);

    private readonly IOrderRepository _orderRepo;
    private readonly IBookRepository _bookRepo;
    private readonly IOrderStatusRepository _statusRepo;

    public OrderService(IOrderRepository orderRepo, IBookRepository bookRepo, IOrderStatusRepository statusRepo)
    {
        _orderRepo = orderRepo;
        _bookRepo = bookRepo;
        _statusRepo = statusRepo;
    }

    public async Task<OrderDto> CreateOrderAsync(CreateOrderDto dto)
    {
        var normalizedPhone = dto.CustomerPhone.Trim();
        if (!AzPhoneRegex.IsMatch(normalizedPhone))
            throw new ArgumentException("Telefon nömrəsi +994 50 123 45 67 formatında olmalıdır.");

        var book = await _bookRepo.GetByIdWithRelationsAsync(dto.BookId);
        if (book == null)
            throw new KeyNotFoundException($"Book with ID {dto.BookId} not found or inactive.");

        if ((book.stock_count ?? 0) <= 0)
            throw new InvalidOperationException($"Book '{book.title}' is out of stock.");

        var finalPrice = book.discount_price ?? book.regular_price;

        var entity = new order
        {
            book_id = dto.BookId,
            customer_phone = normalizedPhone,
            customer_note = dto.CustomerNote,
            final_price = finalPrice,
            status_id = 1,
            created_at = DateTime.UtcNow
        };

        var created = await _orderRepo.CreateAsync(entity);

        // Decrement stock and auto-deactivate if 0
        var bookEntity = await _bookRepo.GetByIdAsync(dto.BookId);
        if (bookEntity != null)
        {
            bookEntity.stock_count = (bookEntity.stock_count ?? 0) - 1;
            if (bookEntity.stock_count <= 0)
            {
                bookEntity.stock_count = 0;
                bookEntity.is_active = false;
            }
            await _bookRepo.UpdateAsync(bookEntity);
        }

        return MapToDto(created);
    }

    public async Task<PagedResult<OrderDto>> GetAllOrdersAsync(int page, int pageSize, int? statusId = null)
    {
        var (items, total) = await _orderRepo.GetAllAsync(page, pageSize, statusId);
        var dtos = items.Select(MapToDto).ToList();
        return PagedResult<OrderDto>.Create(dtos, total, page, pageSize);
    }

    public async Task<OrderDto?> GetOrderByIdAsync(int id)
    {
        var entity = await _orderRepo.GetByIdAsync(id);
        if (entity == null) return null;
        return MapToDto(entity);
    }

    public async Task<OrderDto?> UpdateOrderAsync(int id, UpdateOrderDto dto)
    {
        var entity = await _orderRepo.GetByIdAsync(id);
        if (entity == null) return null;

        var status = await _statusRepo.GetByIdAsync(dto.StatusId);
        if (status == null)
            throw new KeyNotFoundException($"Order status with ID {dto.StatusId} not found.");

        entity.customer_note = dto.CustomerNote ?? entity.customer_note;
        entity.status_id = dto.StatusId;

        await _orderRepo.UpdateAsync(entity);

        var updated = await _orderRepo.GetByIdAsync(id);
        return MapToDto(updated!);
    }

    public async Task<List<OrderStatusDto>> GetOrderStatusesAsync()
    {
        var statuses = await _statusRepo.GetAllAsync();
        return statuses.Select(s => new OrderStatusDto
        {
            Id = s.id,
            Name = s.name
        }).ToList();
    }

    private static OrderDto MapToDto(order o) => new()
    {
        Id = o.id,
        BookId = o.book_id,
        BookTitle = o.book?.title,
        CustomerPhone = o.customer_phone,
        CustomerNote = o.customer_note,
        FinalPrice = o.final_price,
        StatusId = o.status_id,
        StatusName = o.status?.name,
        CreatedAt = o.created_at
    };
}
