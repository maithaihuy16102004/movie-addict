using FilmAddict.Domain.Common;

namespace FilmAddict.Domain.Entities;

public class Film : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Overview { get; set; } = string.Empty;
    public string PosterPath { get; set; } = string.Empty;
    public string BackdropPath { get; set; } = string.Empty;
    public DateTime ReleaseDate { get; set; }
    public int Runtime { get; set; }
    public decimal VoteAverage { get; set; }
    public int TmdbId { get; set; }
    
    public ICollection<FilmGenre> FilmGenres { get; set; } = new List<FilmGenre>();
    public ICollection<WatchlistItem> WatchlistItems { get; set; } = new List<WatchlistItem>();
}
