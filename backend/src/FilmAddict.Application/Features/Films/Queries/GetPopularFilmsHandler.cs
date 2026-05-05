using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Films.Queries;

public class GetPopularFilmsHandler : IRequestHandler<GetPopularFilmsQuery, Result<FilmsResponseDto>>
{
    private readonly ITmdbService _tmdbService;

    public GetPopularFilmsHandler(ITmdbService tmdbService)
    {
        _tmdbService = tmdbService;
    }

    public async Task<Result<FilmsResponseDto>> Handle(GetPopularFilmsQuery request, CancellationToken cancellationToken)
    {
        var tmdbResponse = await _tmdbService.GetPopularFilmsAsync(request.Page);

        if (tmdbResponse == null)
        {
            return Result<FilmsResponseDto>.Failure("Could not fetch films from TMDB");
        }

        var films = tmdbResponse.Results
            .Select(MapToFilmDto)
            .ToList();

        var data = new FilmsResponseDto(
            films,
            tmdbResponse.TotalPages,
            tmdbResponse.TotalResults,
            tmdbResponse.Page
        );

        return Result<FilmsResponseDto>.Success(data);
    }

    private static FilmDto MapToFilmDto(TmdbFilm tmdbFilm)
    {
        var director = tmdbFilm.Credits?.Crew
            .FirstOrDefault(p => p.Job == "Director")?.Name ?? "";

        var trailerKey = tmdbFilm.Videos?.Results
            .FirstOrDefault(v => v.Site == "YouTube" && v.Type == "Trailer")?.Key;

        var posterPath = tmdbFilm.PosterPath != null
            ? $"https://image.tmdb.org/t/p/w342{tmdbFilm.PosterPath}"
            : "";

        var backdropPath = tmdbFilm.BackdropPath != null
            ? $"https://image.tmdb.org/t/p/w1280{tmdbFilm.BackdropPath}"
            : "";

        return new FilmDto(
            tmdbFilm.Id,
            tmdbFilm.Title,
            tmdbFilm.Overview,
            posterPath,
            backdropPath,
            tmdbFilm.ReleaseDate ?? "",
            tmdbFilm.Runtime ?? 0,
            tmdbFilm.VoteAverage,
            director,
            tmdbFilm.Genres?.Select(g => new GenreDto(g.Id, g.Name)).ToList() 
                ?? tmdbFilm.GenreIds?.Select(id => new GenreDto(id, "")).ToList() 
                ?? new List<GenreDto>(),
            trailerKey
        );
    }
}
