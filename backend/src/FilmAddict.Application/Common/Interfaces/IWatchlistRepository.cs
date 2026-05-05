using FilmAddict.Domain.Entities;

namespace FilmAddict.Application.Common.Interfaces;

public interface IWatchlistRepository
{
    Task<List<WatchlistItem>> GetUserWatchlistAsync(int userId);
    Task<bool> IsInWatchlistAsync(int userId, int filmId);
    Task AddToWatchlistAsync(WatchlistItem item);
    Task RemoveFromWatchlistAsync(WatchlistItem item);
    Task<WatchlistItem?> GetWatchlistItemAsync(int userId, int filmId);
    Task SaveChangesAsync();
}
