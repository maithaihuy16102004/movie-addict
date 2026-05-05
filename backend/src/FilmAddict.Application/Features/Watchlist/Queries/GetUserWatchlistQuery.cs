using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Watchlist.Queries;

public record GetUserWatchlistQuery(int UserId) : IRequest<Result<List<FilmDto>>>;
