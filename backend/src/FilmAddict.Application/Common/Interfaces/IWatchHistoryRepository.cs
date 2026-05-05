using FilmAddict.Domain.Entities;

namespace FilmAddict.Application.Common.Interfaces;

public interface IWatchHistoryRepository
{
    Task UpsertWatchHistoryAsync(WatchHistory entry);
    Task<List<WatchHistory>> GetContinueWatchingAsync(Guid profileId, int pageSize = 20);
    Task<List<WatchHistory>> GetWatchHistoryAsync(int userId, int pageSize = 50);
    Task<WatchHistory?> GetByProfileAndFilmAsync(Guid profileId, int filmId);
}
