using FilmAddict.Application.Features.Profiles.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Commands;

public record UpdateProfileCommand(
    Guid ProfileId,
    int UserId,
    string Name,
    string? AvatarUrl,
    bool IsKidsProfile
) : IRequest<ProfileDto>;
