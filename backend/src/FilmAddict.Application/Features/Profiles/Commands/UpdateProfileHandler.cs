using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Features.Profiles.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Commands;

public class UpdateProfileHandler : IRequestHandler<UpdateProfileCommand, ProfileDto>
{
    private readonly IProfileRepository _profileRepository;

    public UpdateProfileHandler(IProfileRepository profileRepository)
    {
        _profileRepository = profileRepository;
    }

    public async Task<ProfileDto> Handle(UpdateProfileCommand request, CancellationToken cancellationToken)
    {
        var profile = await _profileRepository.GetByIdAsync(request.ProfileId);
        if (profile == null)
        {
            throw new KeyNotFoundException($"Profile with ID {request.ProfileId} not found");
        }

        // Validate ownership
        if (profile.UserId != request.UserId)
        {
            throw new UnauthorizedAccessException("You do not have permission to update this profile");
        }

        // Validate unique profile name per user (exclude current profile)
        var nameExists = await _profileRepository.ExistsByNameForUserAsync(
            request.UserId, 
            request.Name, 
            request.ProfileId);
        if (nameExists)
        {
            throw new InvalidOperationException($"Profile name '{request.Name}' already exists for this user");
        }

        profile.Name = request.Name;
        profile.AvatarUrl = request.AvatarUrl;
        profile.IsKidsProfile = request.IsKidsProfile;

        await _profileRepository.UpdateAsync(profile);

        return new ProfileDto(
            profile.Id,
            profile.Name,
            profile.AvatarUrl,
            profile.IsKidsProfile,
            profile.CreatedAt
        );
    }
}
