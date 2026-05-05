using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Features.Auth.DTOs;
using FilmAddict.Domain.Entities;
using MediatR;

namespace FilmAddict.Application.Features.Auth.Commands;

public class RefreshTokenHandler : IRequestHandler<RefreshTokenCommand, AuthResponse?>
{
    private readonly IRefreshTokenRepository _refreshTokenRepository;
    private readonly ITokenService _tokenService;
    private readonly IUserRepository _userRepository;

    public RefreshTokenHandler(
        IRefreshTokenRepository refreshTokenRepository,
        ITokenService tokenService,
        IUserRepository userRepository)
    {
        _refreshTokenRepository = refreshTokenRepository;
        _tokenService = tokenService;
        _userRepository = userRepository;
    }

    public async Task<AuthResponse?> Handle(RefreshTokenCommand request, CancellationToken cancellationToken)
    {
        // 1. Get principal from expired access token (without validating lifetime)
        var principal = _tokenService.GetPrincipalFromExpiredToken(request.AccessToken);
        if (principal == null)
        {
            return null;
        }

        // 2. Extract user ID from the expired token claims
        var userIdClaim = principal.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        if (userIdClaim == null || !int.TryParse(userIdClaim.Value, out var userId))
        {
            return null;
        }

        // 3. Validate the refresh token
        var refreshToken = await _refreshTokenRepository.GetByTokenAsync(request.RefreshToken, cancellationToken);
        if (refreshToken == null)
        {
            return null;
        }

        // 4. Check if refresh token is valid (not expired, not revoked, belongs to the user)
        if (refreshToken.UserId != userId ||
            refreshToken.IsRevoked ||
            refreshToken.ExpiryDate <= DateTime.UtcNow)
        {
            // Revoke the refresh token for security (possible attack)
            if (refreshToken.UserId == userId)
            {
                await _refreshTokenRepository.RevokeAsync(refreshToken, cancellationToken);
            }
            return null;
        }

        // 5. Get the user
        var user = await _userRepository.GetByIdAsync(userId);
        if (user == null)
        {
            return null;
        }

        // 6. Revoke the used refresh token (rotate refresh token)
        await _refreshTokenRepository.RevokeAsync(refreshToken, cancellationToken);

        // 7. Generate new access token
        var (newAccessToken, newAccessTokenExpiresAt) = _tokenService.GenerateAccessToken(user);

        // 8. Generate new refresh token
        var (newRefreshTokenValue, newRefreshTokenExpiresAt) = _tokenService.GenerateRefreshToken();

        // 9. Save new refresh token
        var newRefreshToken = new RefreshToken
        {
            UserId = user.Id,
            Token = newRefreshTokenValue,
            ExpiryDate = newRefreshTokenExpiresAt,
            IsRevoked = false,
            CreatedAt = DateTime.UtcNow
        };

        await _refreshTokenRepository.AddAsync(newRefreshToken, cancellationToken);

        // 10. Return new auth response
        return new AuthResponse(
            new UserDto(
                user.Id,
                user.Email,
                user.Username,
                user.DisplayName,
                user.AvatarUrl,
                user.CreatedAt
            ),
            newAccessToken,
            newAccessTokenExpiresAt,
            newRefreshTokenValue,
            newRefreshTokenExpiresAt
        );
    }
}
