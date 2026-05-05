using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Films.Queries;

public class GetFeaturedFilmsHandler : IRequestHandler<GetFeaturedFilmsQuery, Result<List<FilmDto>>>
{
    private readonly ITmdbService _tmdbService;

    public GetFeaturedFilmsHandler(ITmdbService tmdbService)
    {
        _tmdbService = tmdbService;
    }

    public async Task<Result<List<FilmDto>>> Handle(GetFeaturedFilmsQuery request, CancellationToken cancellationToken)
    {
        var tmdbResponse = await _tmdbService.GetTopRatedFilmsAsync(1);

        if (tmdbResponse == null)
        {
            return Result<List<FilmDto>>.Success(new List<FilmDto>());
        }

        var films = tmdbResponse.Results
            .Take(5)
            .Select(MapToFilmDto)
            .ToList();

        return Result<List<FilmDto>>.Success(films);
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
