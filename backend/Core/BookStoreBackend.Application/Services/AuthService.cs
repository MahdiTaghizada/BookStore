using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using BookStoreBackend.Application.DTOs;
using BookStoreBackend.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace BookStoreBackend.Application.Services;

public class AuthService : IAuthService
{
    private readonly IAdminRepository _adminRepo;
    private readonly IConfiguration _configuration;

    public AuthService(IAdminRepository adminRepo, IConfiguration configuration)
    {
        _adminRepo = adminRepo;
        _configuration = configuration;
    }

    public async Task<TokenDto?> LoginAsync(LoginDto dto)
    {
        var admin = await _adminRepo.GetByUsernameAsync(dto.Username);
        if (admin == null)
            return null;

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, admin.password_hash))
            return null;

        await _adminRepo.UpdateLastLoginAsync(admin.id);

        var token = GenerateJwtToken(admin.id, admin.username);
        return token;
    }

    private TokenDto GenerateJwtToken(int adminId, string username)
    {
        var jwtSettings = _configuration.GetSection("Jwt");
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["Key"]!));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var expiration = DateTime.UtcNow.AddHours(
            double.Parse(jwtSettings["ExpireHours"] ?? "8"));

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, adminId.ToString()),
            new Claim(JwtRegisteredClaimNames.UniqueName, username),
            new Claim(ClaimTypes.Role, "Admin"),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: jwtSettings["Issuer"],
            audience: jwtSettings["Audience"],
            claims: claims,
            expires: expiration,
            signingCredentials: credentials
        );

        return new TokenDto
        {
            Token = new JwtSecurityTokenHandler().WriteToken(token),
            Expiration = expiration
        };
    }
}
