using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using FilmAddict.Domain.Entities;
using MediatR;

namespace FilmAddict.Application.Features.Films.Queries;

public class GetFilmByIdHandler : IRequestHandler<GetFilmByIdQuery, Result<FilmDto>>
{
    private readonly ITmdbService _tmdbService;
    private readonly IFilmRepository _filmRepository;

    public GetFilmByIdHandler(ITmdbService tmdbService, IFilmRepository filmRepository)
    {
        _tmdbService = tmdbService;
        _filmRepository = filmRepository;
    }

    public async Task<Result<FilmDto>> Handle(GetFilmByIdQuery request, CancellationToken cancellationToken)
    {
        var tmdbFilm = await _tmdbService.GetFilmByIdAsync(request.Id);

        if (tmdbFilm == null)
        {
            return Result<FilmDto>.Failure("Film not found");
        }

        var localFilm = await _filmRepository.GetByTmdbIdAsync(request.Id);
        if (localFilm == null)
        {
            var filmToSave = new Film
            {
                TmdbId = tmdbFilm.Id,
                Title = tmdbFilm.Title,
                Overview = tmdbFilm.Overview,
                PosterPath = tmdbFilm.PosterPath ?? "",
                BackdropPath = tmdbFilm.BackdropPath ?? "",
                ReleaseDate = DateTime.TryParse(tmdbFilm.ReleaseDate, out var rd) ? DateTime.SpecifyKind(rd, DateTimeKind.Utc) : DateTime.UtcNow,
                Runtime = tmdbFilm.Runtime ?? 0,
                VoteAverage = tmdbFilm.VoteAverage
            };

            await _filmRepository.AddAsync(filmToSave);
            await _filmRepository.SaveChangesAsync();
        }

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

        var data = new FilmDto(
            tmdbFilm.Id,
            tmdbFilm.Title,
            tmdbFilm.Overview,
            posterPath,
            backdropPath,
            tmdbFilm.ReleaseDate ?? "",
            tmdbFilm.Runtime ?? 0,
            tmdbFilm.VoteAverage,
            director,
            tmdbFilm.Genres?.Select(g => new GenreDto(g.Id, g.Name)).ToList() ?? new List<GenreDto>(),
            trailerKey
        );

        return Result<FilmDto>.Success(data);
    }
}
