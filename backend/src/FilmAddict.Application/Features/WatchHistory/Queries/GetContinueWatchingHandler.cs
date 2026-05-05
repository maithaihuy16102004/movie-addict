using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.WatchHistory.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.WatchHistory.Queries;

public class GetContinueWatchingHandler : IRequestHandler<GetContinueWatchingQuery, Result<List<WatchHistoryDto>>>
{
    private readonly IWatchHistoryRepository _watchHistoryRepository;
    private readonly IProfileRepository _profileRepository;
    private readonly IFilmRepository _filmRepository;

    public GetContinueWatchingHandler(
        IWatchHistoryRepository watchHistoryRepository,
        IProfileRepository profileRepository,
        IFilmRepository filmRepository)
    {
        _watchHistoryRepository = watchHistoryRepository;
        _profileRepository = profileRepository;
        _filmRepository = filmRepository;
    }

    public async Task<Result<List<WatchHistoryDto>>> Handle(GetContinueWatchingQuery request, CancellationToken cancellationToken)
    {
        // Validate profile belongs to user
        var profile = await _profileRepository.GetByIdAsync(request.ProfileId);
        if (profile == null || profile.UserId != request.UserId)
        {
            return Result<List<WatchHistoryDto>>.Failure("Invalid profile or profile does not belong to user");
        }

        var watchHistories = await _watchHistoryRepository.GetContinueWatchingAsync(
            request.ProfileId, 
            request.PageSize);

        var list = new List<WatchHistoryDto>();
        foreach (var wh in watchHistories)
        {
            var film = await _filmRepository.GetByIdAsync(wh.FilmId);
            list.Add(new WatchHistoryDto(
                wh.Id,
                wh.FilmId,
                wh.CreatedAt,
                wh.WatchDuration,
                wh.Position,
                wh.IsCompleted,
                film?.Title,
                film?.PosterPath
            ));
        }

        return Result<List<WatchHistoryDto>>.Success(list);
    }
}
