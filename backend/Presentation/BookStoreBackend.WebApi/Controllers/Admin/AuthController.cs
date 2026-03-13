using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BookStoreBackend.WebApi.Controllers.Admin;

[ApiController]
[Route("api/admin/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public async Task<ActionResult<TokenDto>> Login([FromBody] LoginDto dto)
    {
        var result = await _authService.LoginAsync(dto);
        if (result == null)
            return Unauthorized(new { error = "Yanlış istifadəçi adı və ya şifrə." });

        return Ok(result);
    }
}
