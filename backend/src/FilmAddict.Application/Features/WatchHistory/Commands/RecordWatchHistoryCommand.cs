using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.WatchHistory.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.WatchHistory.Commands;

public record RecordWatchHistoryCommand(
    int UserId,
    Guid ProfileId,
    int FilmId,
    int WatchDuration,
    int Position,
    int FilmRuntime
) : IRequest<Result<WatchHistoryDto>>;
