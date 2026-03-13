namespace BookStoreBackend.Application.DTOs;

public class LoginDto
{
    [System.ComponentModel.DataAnnotations.Required]
    public string Username { get; set; } = null!;

    [System.ComponentModel.DataAnnotations.Required]
    public string Password { get; set; } = null!;
}

public class TokenDto
{
    public string Token { get; set; } = null!;
    public DateTime Expiration { get; set; }
}
