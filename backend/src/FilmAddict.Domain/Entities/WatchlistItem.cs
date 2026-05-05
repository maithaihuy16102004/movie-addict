using FilmAddict.Domain.Common;

namespace FilmAddict.Domain.Entities;

public class WatchlistItem : BaseEntity
{
    public int UserId { get; set; }
    public int FilmId { get; set; }

    // Navigation properties
    public User User { get; set; } = null!;
    public Film Film { get; set; } = null!;
}
