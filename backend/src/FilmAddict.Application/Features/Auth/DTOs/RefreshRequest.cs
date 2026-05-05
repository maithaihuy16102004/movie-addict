namespace FilmAddict.Application.Features.Auth.DTOs;

public record RefreshRequest(
    string AccessToken,
    string RefreshToken
);
