using Microsoft.EntityFrameworkCore;
using FilmAddict.Domain.Entities;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Infrastructure.Data;

namespace FilmAddict.Infrastructure.Repositories;

public class WatchlistRepository : IWatchlistRepository
{
    private readonly FilmAddictDbContext _context;

    public WatchlistRepository(FilmAddictDbContext context)
    {
        _context = context;
    }

    public async Task<List<WatchlistItem>> GetUserWatchlistAsync(int userId)
    {
        return await _context.WatchlistItems
            .Include(w => w.Film)
                .ThenInclude(f => f.FilmGenres)
                    .ThenInclude(fg => fg.Genre)
            .Where(w => w.UserId == userId)
            .OrderByDescending(w => w.CreatedAt)
            .ToListAsync();
    }

    public async Task<bool> IsInWatchlistAsync(int userId, int filmId)
    {
        return await _context.WatchlistItems
            .AnyAsync(w => w.UserId == userId && w.FilmId == filmId);
    }

    public async Task AddToWatchlistAsync(WatchlistItem item)
    {
        await _context.WatchlistItems.AddAsync(item);
    }

    public async Task RemoveFromWatchlistAsync(WatchlistItem item)
    {
        _context.WatchlistItems.Remove(item);
        await Task.CompletedTask;
    }

    public async Task<WatchlistItem?> GetWatchlistItemAsync(int userId, int filmId)
    {
        return await _context.WatchlistItems
            .FirstOrDefaultAsync(w => w.UserId == userId && w.FilmId == filmId);
    }

    public async Task SaveChangesAsync()
    {
        await _context.SaveChangesAsync();
    }
}
