using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using FilmAddict.Domain.Entities;
using MediatR;

namespace FilmAddict.Application.Features.Genres.Queries;

public class GetGenresHandler : IRequestHandler<GetGenresQuery, Result<List<GenreDto>>>
{
    private readonly ITmdbService _tmdbService;
    private readonly IGenreRepository _genreRepository;

    public GetGenresHandler(ITmdbService tmdbService, IGenreRepository genreRepository)
    {
        _tmdbService = tmdbService;
        _genreRepository = genreRepository;
    }

    public async Task<Result<List<GenreDto>>> Handle(GetGenresQuery request, CancellationToken cancellationToken)
    {
        // First try to get genres from the local database
        var localGenres = await _genreRepository.GetAllAsync();
        
        // If we have genres in the DB, return them
        if (localGenres.Any())
        {
            var data = localGenres.Select(g => new GenreDto(g.Id, g.Name)).ToList();
            return Result<List<GenreDto>>.Success(data);
        }

        // Otherwise, fetch from TMDB, save to DB, and return
        var tmdbResponse = await _tmdbService.GetGenresAsync();
        
        if (tmdbResponse == null || tmdbResponse.Genres == null)
        {
            return Result<List<GenreDto>>.Success(new List<GenreDto>());
        }

        var genresToAdd = tmdbResponse.Genres.Select(g => new Genre
        {
            Id = g.Id,
            Name = g.Name
        }).ToList();

        await _genreRepository.AddRangeAsync(genresToAdd);
        await _genreRepository.SaveChangesAsync();

        var resultData = genresToAdd.Select(g => new GenreDto(g.Id, g.Name)).ToList();
        return Result<List<GenreDto>>.Success(resultData);
    }
}
