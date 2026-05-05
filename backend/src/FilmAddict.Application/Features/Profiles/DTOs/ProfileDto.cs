namespace FilmAddict.Application.Features.Profiles.DTOs;

public record ProfileDto(
    Guid Id,
    string Name,
    string? AvatarUrl,
    bool IsKidsProfile,
    DateTime CreatedAt
);
