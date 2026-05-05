namespace FilmAddict.Application.Features.Auth.DTOs;

public record RegisterRequest(
    string Email,
    string Username,
    string Password,
    string DisplayName
);
