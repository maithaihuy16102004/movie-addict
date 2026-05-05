using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.WatchHistory.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.WatchHistory.Queries;

public class GetWatchHistoryHandler : IRequestHandler<GetWatchHistoryQuery, Result<List<WatchHistoryDto>>>
{
    private readonly IWatchHistoryRepository _watchHistoryRepository;
    private readonly IFilmRepository _filmRepository;

    public GetWatchHistoryHandler(
        IWatchHistoryRepository watchHistoryRepository,
        IFilmRepository filmRepository)
    {
        _watchHistoryRepository = watchHistoryRepository;
        _filmRepository = filmRepository;
    }

    public async Task<Result<List<WatchHistoryDto>>> Handle(GetWatchHistoryQuery request, CancellationToken cancellationToken)
    {
        var watchHistories = await _watchHistoryRepository.GetWatchHistoryAsync(
            request.UserId, 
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
