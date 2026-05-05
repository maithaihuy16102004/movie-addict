using FilmAddict.Application.Common.Interfaces;
using MediatR;

namespace FilmAddict.Application.Features.Profiles.Commands;

public class DeleteProfileHandler : IRequestHandler<DeleteProfileCommand, Unit>
{
    private readonly IProfileRepository _profileRepository;

    public DeleteProfileHandler(IProfileRepository profileRepository)
    {
        _profileRepository = profileRepository;
    }

    public async Task<Unit> Handle(DeleteProfileCommand request, CancellationToken cancellationToken)
    {
        var profile = await _profileRepository.GetByIdAsync(request.ProfileId);
        if (profile == null)
        {
            throw new KeyNotFoundException($"Profile with ID {request.ProfileId} not found");
        }

        // Validate ownership
        if (profile.UserId != request.UserId)
        {
            throw new UnauthorizedAccessException("You do not have permission to delete this profile");
        }

        await _profileRepository.DeleteAsync(request.ProfileId);
        return Unit.Value;
    }
}
