namespace FilmAddict.Application.Features.WatchHistory.DTOs;

public record WatchHistoryDto(
    Guid Id,
    int FilmId,
    DateTime WatchedAt,
    int WatchDuration,
    int Position,
    bool IsCompleted,
    string? FilmTitle,
    string? PosterPath
);
