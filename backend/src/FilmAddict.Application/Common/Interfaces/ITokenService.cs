using FilmAddict.Domain.Entities;
using System.Security.Claims;

namespace FilmAddict.Application.Common.Interfaces;

public interface ITokenService
{
    (string token, DateTime expiresAt) GenerateAccessToken(User user);
    (string token, DateTime expiresAt) GenerateRefreshToken();
    ClaimsPrincipal? GetPrincipalFromExpiredToken(string token);
    bool ValidateToken(string token);
}
