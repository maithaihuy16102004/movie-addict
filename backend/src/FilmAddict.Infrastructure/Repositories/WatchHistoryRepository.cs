using Microsoft.EntityFrameworkCore;
using FilmAddict.Domain.Entities;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Infrastructure.Data;

namespace FilmAddict.Infrastructure.Repositories;

public class WatchHistoryRepository : IWatchHistoryRepository
{
    private readonly FilmAddictDbContext _context;

    public WatchHistoryRepository(FilmAddictDbContext context)
    {
        _context = context;
    }

    public async Task UpsertWatchHistoryAsync(WatchHistory entry)
    {
        var existing = await _context.WatchHistories
            .FirstOrDefaultAsync(w => w.ProfileId == entry.ProfileId && w.FilmId == entry.FilmId);

        if (existing != null)
        {
            existing.WatchDuration = entry.WatchDuration;
            existing.Position = entry.Position;
            existing.IsCompleted = entry.IsCompleted;
            _context.WatchHistories.Update(existing);
        }
        else
        {
            await _context.WatchHistories.AddAsync(entry);
        }
    }

    public async Task<List<WatchHistory>> GetContinueWatchingAsync(Guid profileId, int pageSize = 20)
    {
        return await _context.WatchHistories
            .Where(w => w.ProfileId == profileId && !w.IsCompleted)
            .OrderByDescending(w => w.UpdatedAt)
            .Take(pageSize)
            .ToListAsync();
    }

    public async Task<List<WatchHistory>> GetWatchHistoryAsync(int userId, int pageSize = 50)
    {
        return await _context.WatchHistories
            .Where(w => w.UserId == userId)
            .OrderByDescending(w => w.UpdatedAt)
            .Take(pageSize)
            .ToListAsync();
    }

    public async Task<WatchHistory?> GetByProfileAndFilmAsync(Guid profileId, int filmId)
    {
        return await _context.WatchHistories
            .FirstOrDefaultAsync(w => w.ProfileId == profileId && w.FilmId == filmId);
    }
}
