using FilmAddict.Domain.Entities;

namespace FilmAddict.Application.Common.Interfaces;

public interface IGenreRepository
{
    Task<List<Genre>> GetAllAsync();
    Task AddRangeAsync(IEnumerable<Genre> genres);
    Task SaveChangesAsync();
}
