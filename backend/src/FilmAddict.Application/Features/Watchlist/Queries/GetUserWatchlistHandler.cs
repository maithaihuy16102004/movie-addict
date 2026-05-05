using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Watchlist.Queries;

public class GetUserWatchlistHandler : IRequestHandler<GetUserWatchlistQuery, Result<List<FilmDto>>>
{
    private readonly IWatchlistRepository _watchlistRepository;

    public GetUserWatchlistHandler(IWatchlistRepository watchlistRepository)
    {
        _watchlistRepository = watchlistRepository;
    }

    public async Task<Result<List<FilmDto>>> Handle(GetUserWatchlistQuery request, CancellationToken cancellationToken)
    {
        var watchlistItems = await _watchlistRepository.GetUserWatchlistAsync(request.UserId);

        var data = watchlistItems.Select(w => new FilmDto(
            w.Film.TmdbId,
            w.Film.Title,
            w.Film.Overview,
            w.Film.PosterPath,
            w.Film.BackdropPath,
            w.Film.ReleaseDate.ToString("yyyy-MM-dd"),
            w.Film.Runtime,
            w.Film.VoteAverage,
            "", 
            w.Film.FilmGenres?.Select(fg => new GenreDto(fg.GenreId, fg.Genre.Name)).ToList() ?? new List<GenreDto>(),
            null
        )).ToList();

        return Result<List<FilmDto>>.Success(data);
    }
}
