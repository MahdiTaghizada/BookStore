namespace BookStoreBackend.Application.DTOs;

public class OrderDto
{
    public int Id { get; set; }
    public int? BookId { get; set; }
    public string? BookTitle { get; set; }
    public string CustomerPhone { get; set; } = null!;
    public string? CustomerNote { get; set; }
    public decimal FinalPrice { get; set; }
    public int StatusId { get; set; }
    public string? StatusName { get; set; }
    public DateTime? CreatedAt { get; set; }
}

public class CreateOrderDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public int BookId { get; set; }

    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.RegularExpression(@"^\+994 \d{2} \d{3} \d{2} \d{2}$", ErrorMessage = "Telefon nömrəsi +994 50 123 45 67 formatında olmalıdır.")]
    [System.ComponentModel.DataAnnotations.MaxLength(17)]
    public string CustomerPhone { get; set; } = null!;

    public string? CustomerNote { get; set; }
}

public class UpdateOrderDto
{
    public string? CustomerNote { get; set; }

    [System.ComponentModel.DataAnnotations.Required]
    public int StatusId { get; set; }
}

public class OrderStatusDto
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
}
