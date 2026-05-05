using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using MediatR;

namespace FilmAddict.Application.Features.Watchlist.Commands;

public class RemoveFromWatchlistHandler : IRequestHandler<RemoveFromWatchlistCommand, Result<bool>>
{
    private readonly IWatchlistRepository _watchlistRepository;
    private readonly IFilmRepository _filmRepository;

    public RemoveFromWatchlistHandler(IWatchlistRepository watchlistRepository, IFilmRepository filmRepository)
    {
        _watchlistRepository = watchlistRepository;
        _filmRepository = filmRepository;
    }

    public async Task<Result<bool>> Handle(RemoveFromWatchlistCommand request, CancellationToken cancellationToken)
    {
        var film = await _filmRepository.GetByTmdbIdAsync(request.TmdbId);
        if (film == null) return Result<bool>.Failure("Film not found");

        var item = await _watchlistRepository.GetWatchlistItemAsync(request.UserId, film.Id);
        if (item == null) return Result<bool>.Success(true, "Already not in watchlist");

        await _watchlistRepository.RemoveFromWatchlistAsync(item);
        await _watchlistRepository.SaveChangesAsync();

        return Result<bool>.Success(true, "Removed from watchlist");
    }
}
