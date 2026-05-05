using FilmAddict.Application.Common.Models;
using MediatR;

namespace FilmAddict.Application.Features.Watchlist.Commands;

public record RemoveFromWatchlistCommand(int UserId, int TmdbId) : IRequest<Result<bool>>;
