using Microsoft.EntityFrameworkCore;
using FilmAddict.Domain.Entities;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Infrastructure.Data;

namespace FilmAddict.Infrastructure.Repositories;

public class FilmRepository : IFilmRepository
{
    private readonly FilmAddictDbContext _context;

    public FilmRepository(FilmAddictDbContext context)
    {
        _context = context;
    }

    public async Task<Film?> GetByIdAsync(int id)
    {
        return await _context.Films
            .Include(f => f.FilmGenres)
                .ThenInclude(fg => fg.Genre)
            .FirstOrDefaultAsync(f => f.Id == id);
    }

    public async Task<Film?> GetByTmdbIdAsync(int tmdbId)
    {
        return await _context.Films
            .Include(f => f.FilmGenres)
                .ThenInclude(fg => fg.Genre)
            .FirstOrDefaultAsync(f => f.TmdbId == tmdbId);
    }

    public async Task AddAsync(Film film)
    {
        await _context.Films.AddAsync(film);
    }

    public async Task<bool> ExistsAsync(int tmdbId)
    {
        return await _context.Films
            .AnyAsync(f => f.TmdbId == tmdbId);
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }
}
