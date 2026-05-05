namespace FilmAddict.Application.Features.Auth.DTOs;

public record AuthResponse(
    UserDto User,
    string AccessToken,
    DateTime AccessTokenExpiresAt,
    string RefreshToken,
    DateTime RefreshTokenExpiresAt
);

public record UserDto(
    int Id,
    string Email,
    string Username,
    string DisplayName,
    string? AvatarUrl,
    DateTime CreatedAt
);
