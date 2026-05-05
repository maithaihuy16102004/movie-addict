using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.WatchHistory.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.WatchHistory.Queries;

public record GetContinueWatchingQuery(
    Guid ProfileId,
    int UserId,
    int PageSize = 20
) : IRequest<Result<List<WatchHistoryDto>>>;
