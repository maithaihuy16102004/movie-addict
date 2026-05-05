using FilmAddict.Domain.Entities;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Features.Profiles.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Commands;

public class CreateProfileHandler : IRequestHandler<CreateProfileCommand, ProfileDto>
{
    private readonly IProfileRepository _profileRepository;

    public CreateProfileHandler(IProfileRepository profileRepository)
    {
        _profileRepository = profileRepository;
    }

    public async Task<ProfileDto> Handle(CreateProfileCommand request, CancellationToken cancellationToken)
    {
        // Validate max 5 profiles per user
        var profileCount = await _profileRepository.CountByUserIdAsync(request.UserId);
        if (profileCount >= 5)
        {
            throw new InvalidOperationException("User cannot have more than 5 profiles");
        }

        // Validate unique profile name per user
        var nameExists = await _profileRepository.ExistsByNameForUserAsync(request.UserId, request.Name);
        if (nameExists)
        {
            throw new InvalidOperationException($"Profile name '{request.Name}' already exists for this user");
        }

        var profile = new Profile
        {
            Id = Guid.NewGuid(),
            UserId = request.UserId,
            Name = request.Name,
            AvatarUrl = request.AvatarUrl,
            IsKidsProfile = request.IsKidsProfile,
            CreatedAt = DateTime.UtcNow
        };

        await _profileRepository.AddAsync(profile);

        return new ProfileDto(
            profile.Id,
            profile.Name,
            profile.AvatarUrl,
            profile.IsKidsProfile,
            profile.CreatedAt
        );
    }
}
