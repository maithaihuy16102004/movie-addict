using FilmAddict.Domain.Entities;

namespace FilmAddict.Application.Common.Interfaces;

public interface IFilmRepository
{
    Task<Film?> GetByIdAsync(int id);
    Task<Film?> GetByTmdbIdAsync(int tmdbId);
    Task AddAsync(Film film);
    Task<bool> ExistsAsync(int tmdbId);
    Task SaveChangesAsync();
}
