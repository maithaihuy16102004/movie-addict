using FilmAddict.Domain.Common;

namespace FilmAddict.Domain.Entities;

public class Profile : BaseEntity<Guid>
{
    public int UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? AvatarUrl { get; set; }
    public bool IsKidsProfile { get; set; } = false;

    // Navigation properties
    public User User { get; set; } = null!;
}
