namespace FilmAddict.Application.Features.Films.DTOs;

public record FilmDto(
    int Id,
    string Title,
    string Overview,
    string PosterPath,
    string BackdropPath,
    string ReleaseDate,
    int Runtime,
    decimal VoteAverage,
    string Director,
    List<GenreDto> Genres,
    string? TrailerKey
);

public record GenreDto(
    int Id,
    string Name
);

public record FilmsResponseDto(
    List<FilmDto> Films,
    int TotalPages,
    int TotalResults,
    int Page
);
