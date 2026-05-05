using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.WatchHistory.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.WatchHistory.Queries;

public record GetWatchHistoryQuery(
    int UserId,
    int PageSize = 50
) : IRequest<Result<List<WatchHistoryDto>>>;
