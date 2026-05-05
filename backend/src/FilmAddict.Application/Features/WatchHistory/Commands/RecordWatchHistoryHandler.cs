using DomainWatchHistory = FilmAddict.Domain.Entities.WatchHistory;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.WatchHistory.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.WatchHistory.Commands;

public class RecordWatchHistoryHandler : IRequestHandler<RecordWatchHistoryCommand, Result<WatchHistoryDto>>
{
    private readonly IWatchHistoryRepository _watchHistoryRepository;
    private readonly IProfileRepository _profileRepository;
    private readonly IFilmRepository _filmRepository;

    public RecordWatchHistoryHandler(
        IWatchHistoryRepository watchHistoryRepository,
        IProfileRepository profileRepository,
        IFilmRepository filmRepository)
    {
        _watchHistoryRepository = watchHistoryRepository;
        _profileRepository = profileRepository;
        _filmRepository = filmRepository;
    }

    public async Task<Result<WatchHistoryDto>> Handle(RecordWatchHistoryCommand request, CancellationToken cancellationToken)
    {
        // Validate profile belongs to user
        var profile = await _profileRepository.GetByIdAsync(request.ProfileId);
        if (profile == null || profile.UserId != request.UserId)
        {
            return Result<WatchHistoryDto>.Failure("Invalid profile or profile does not belong to user");
        }

        // Calculate IsCompleted (if position >= 90% of film duration)
        var isCompleted = request.FilmRuntime > 0 && 
                         (double)request.Position / request.FilmRuntime >= 0.9;

        var entry = new DomainWatchHistory
        {
            UserId = request.UserId,
            ProfileId = request.ProfileId,
            FilmId = request.FilmId,
            WatchDuration = request.WatchDuration,
            Position = request.Position,
            IsCompleted = isCompleted
        };

        await _watchHistoryRepository.UpsertWatchHistoryAsync(entry);

        // Get film info for DTO
        var film = await _filmRepository.GetByIdAsync(request.FilmId);

        var data = new WatchHistoryDto(
            entry.Id,
            entry.FilmId,
            entry.CreatedAt == default ? DateTime.UtcNow : entry.CreatedAt,
            entry.WatchDuration,
            entry.Position,
            entry.IsCompleted,
            film?.Title,
            film?.PosterPath
        );

        return Result<WatchHistoryDto>.Success(data);
    }
}
