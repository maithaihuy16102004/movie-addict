using FilmAddict.Application.Features.Profiles.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Queries;

public record GetUserProfilesQuery(
    int UserId
) : IRequest<List<ProfileDto>>;
