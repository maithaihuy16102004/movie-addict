using Microsoft.EntityFrameworkCore;
using FilmAddict.Domain.Entities;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Infrastructure.Data;

namespace FilmAddict.Infrastructure.Repositories;

public class GenreRepository : IGenreRepository
{
    private readonly FilmAddictDbContext _context;

    public GenreRepository(FilmAddictDbContext context)
    {
        _context = context;
    }

    public async Task<List<Genre>> GetAllAsync()
    {
        return await _context.Genres.ToListAsync();
    }

    public async Task AddRangeAsync(IEnumerable<Genre> genres)
    {
        await _context.Genres.AddRangeAsync(genres);
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }
}
