using FilmAddict.Domain.Common;

namespace FilmAddict.Domain.Entities;

public class WatchHistory : BaseEntity<Guid>
{
    public int UserId { get; set; }
    public Guid ProfileId { get; set; }
    public int FilmId { get; set; }
    public int WatchDuration { get; set; }
    public int Position { get; set; }
    public bool IsCompleted { get; set; } = false;

    // Navigation properties
    public User User { get; set; } = null!;
    public Profile Profile { get; set; } = null!;
    public Film Film { get; set; } = null!;
}
