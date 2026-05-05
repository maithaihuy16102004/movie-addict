using Microsoft.EntityFrameworkCore;
using FilmAddict.Domain.Entities;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Infrastructure.Data;

namespace FilmAddict.Infrastructure.Repositories;

public class ProfileRepository : IProfileRepository
{
    private readonly FilmAddictDbContext _context;

    public ProfileRepository(FilmAddictDbContext context)
    {
        _context = context;
    }

    public async Task<Profile?> GetByIdAsync(Guid id)
    {
        return await _context.Profiles.FindAsync(id);
    }

    public async Task<List<Profile>> GetByUserIdAsync(int userId)
    {
        return await _context.Profiles
            .Where(p => p.UserId == userId)
            .OrderBy(p => p.CreatedAt)
            .ToListAsync();
    }

    public async Task AddAsync(Profile profile)
    {
        await _context.Profiles.AddAsync(profile);
    }

    public async Task UpdateAsync(Profile profile)
    {
        _context.Profiles.Update(profile);
        await Task.CompletedTask;
    }

    public async Task DeleteAsync(Guid id)
    {
        var profile = await _context.Profiles.FindAsync(id);
        if (profile != null)
        {
            _context.Profiles.Remove(profile);
        }
    }

    public async Task<bool> ExistsByNameForUserAsync(int userId, string name, Guid? excludeProfileId = null)
    {
        var query = _context.Profiles
            .Where(p => p.UserId == userId && p.Name.ToLower() == name.ToLower());

        if (excludeProfileId.HasValue)
        {
            query = query.Where(p => p.Id != excludeProfileId.Value);
        }

        return await query.AnyAsync();
    }

    public async Task<int> CountByUserIdAsync(int userId)
    {
        return await _context.Profiles
            .CountAsync(p => p.UserId == userId);
    }
}
