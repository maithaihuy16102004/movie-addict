using FilmAddict.Domain.Entities;

namespace FilmAddict.Application.Common.Interfaces;

public interface IProfileRepository
{
    Task<Profile?> GetByIdAsync(Guid id);
    Task<List<Profile>> GetByUserIdAsync(int userId);
    Task AddAsync(Profile profile);
    Task UpdateAsync(Profile profile);
    Task DeleteAsync(Guid id);
    Task<bool> ExistsByNameForUserAsync(int userId, string name, Guid? excludeProfileId = null);
    Task<int> CountByUserIdAsync(int userId);
}
