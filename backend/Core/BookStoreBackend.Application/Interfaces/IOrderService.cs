using BookStoreBackend.Application.DTOs;

namespace BookStoreBackend.Application.Interfaces;

public interface IOrderService
{
    Task<OrderDto> CreateOrderAsync(CreateOrderDto dto);
    Task<PagedResult<OrderDto>> GetAllOrdersAsync(int page, int pageSize, int? statusId = null);
    Task<OrderDto?> GetOrderByIdAsync(int id);
    Task<OrderDto?> UpdateOrderAsync(int id, UpdateOrderDto dto);
    Task<List<OrderStatusDto>> GetOrderStatusesAsync();
}
