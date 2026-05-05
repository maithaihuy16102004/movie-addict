using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Features.Auth.DTOs;
using FilmAddict.Domain.Entities;
using MediatR;

namespace FilmAddict.Application.Features.Auth.Commands;

public class LoginHandler : IRequestHandler<LoginCommand, AuthResponse?>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ITokenService _tokenService;
    private readonly IRefreshTokenRepository _refreshTokenRepository;

    public LoginHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ITokenService tokenService,
        IRefreshTokenRepository refreshTokenRepository)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _tokenService = tokenService;
        _refreshTokenRepository = refreshTokenRepository;
    }

    public async Task<AuthResponse?> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        // Tìm user theo email
        var user = await _userRepository.GetByEmailAsync(request.Email);

        if (user == null)
        {
            return null;
        }

        // Verify password
        if (!_passwordHasher.VerifyPassword(request.Password, user.PasswordHash))
        {
            return null;
        }

        // Generate access token
        var (accessToken, accessTokenExpiresAt) = _tokenService.GenerateAccessToken(user);

        // Generate refresh token
        var (refreshTokenValue, refreshTokenExpiresAt) = _tokenService.GenerateRefreshToken();

        // Save refresh token to database
        var refreshToken = new RefreshToken
        {
            UserId = user.Id,
            Token = refreshTokenValue,
            ExpiryDate = refreshTokenExpiresAt,
            IsRevoked = false,
            CreatedAt = DateTime.UtcNow
        };

        await _refreshTokenRepository.AddAsync(refreshToken, cancellationToken);

        return new AuthResponse(
            new UserDto(
                user.Id,
                user.Email,
                user.Username,
                user.DisplayName,
                user.AvatarUrl,
                user.CreatedAt
            ),
            accessToken,
            accessTokenExpiresAt,
            refreshTokenValue,
            refreshTokenExpiresAt
        );
    }
}
