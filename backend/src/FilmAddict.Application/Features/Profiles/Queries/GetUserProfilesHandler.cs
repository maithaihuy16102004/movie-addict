using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Features.Profiles.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Queries;

public class GetUserProfilesHandler : IRequestHandler<GetUserProfilesQuery, List<ProfileDto>>
{
    private readonly IProfileRepository _profileRepository;

    public GetUserProfilesHandler(IProfileRepository profileRepository)
    {
        _profileRepository = profileRepository;
    }

    public async Task<List<ProfileDto>> Handle(GetUserProfilesQuery request, CancellationToken cancellationToken)
    {
        var profiles = await _profileRepository.GetByUserIdAsync(request.UserId);

        return profiles.Select(p => new ProfileDto(
            p.Id,
            p.Name,
            p.AvatarUrl,
            p.IsKidsProfile,
            p.CreatedAt
        )).ToList();
    }
}
