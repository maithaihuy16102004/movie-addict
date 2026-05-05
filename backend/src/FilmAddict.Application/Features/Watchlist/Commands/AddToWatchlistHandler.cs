using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Domain.Entities;
using MediatR;

namespace FilmAddict.Application.Features.Watchlist.Commands;

public class AddToWatchlistHandler : IRequestHandler<AddToWatchlistCommand, Result<bool>>
{
    private readonly IWatchlistRepository _watchlistRepository;
    private readonly IFilmRepository _filmRepository;
    private readonly ITmdbService _tmdbService;

    public AddToWatchlistHandler(
        IWatchlistRepository watchlistRepository, 
        IFilmRepository filmRepository,
        ITmdbService tmdbService)
    {
        _watchlistRepository = watchlistRepository;
        _filmRepository = filmRepository;
        _tmdbService = tmdbService;
    }

    public async Task<Result<bool>> Handle(AddToWatchlistCommand request, CancellationToken cancellationToken)
    {
        // 1. Ensure film exists in local DB
        var film = await _filmRepository.GetByTmdbIdAsync(request.TmdbId);
        
        if (film == null)
        {
            var tmdbFilm = await _tmdbService.GetFilmByIdAsync(request.TmdbId);
            if (tmdbFilm == null) return Result<bool>.Failure("Film not found on TMDB");

            film = new Film
            {
                TmdbId = tmdbFilm.Id,
                Title = tmdbFilm.Title,
                Overview = tmdbFilm.Overview,
                PosterPath = tmdbFilm.PosterPath ?? "",
                BackdropPath = tmdbFilm.BackdropPath ?? "",
                ReleaseDate = DateTime.TryParse(tmdbFilm.ReleaseDate, out var rd) ? DateTime.SpecifyKind(rd, DateTimeKind.Utc) : DateTime.UtcNow,
                Runtime = tmdbFilm.Runtime ?? 0,
                VoteAverage = tmdbFilm.VoteAverage
            };

            await _filmRepository.AddAsync(film);
            await _filmRepository.SaveChangesAsync();
        }

        // 2. Check if already in watchlist
        if (await _watchlistRepository.IsInWatchlistAsync(request.UserId, film.Id))
        {
            return Result<bool>.Success(true, "Already in watchlist");
        }

        // 3. Add to watchlist
        var item = new WatchlistItem
        {
            UserId = request.UserId,
            FilmId = film.Id
        };

        await _watchlistRepository.AddToWatchlistAsync(item);
        await _watchlistRepository.SaveChangesAsync();

        return Result<bool>.Success(true, "Added to watchlist");
    }
}
