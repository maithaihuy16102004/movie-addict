using FilmAddict.Application.Features.Profiles.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Commands;

public record CreateProfileCommand(
    int UserId,
    string Name,
    string? AvatarUrl,
    bool IsKidsProfile
) : IRequest<ProfileDto>;
