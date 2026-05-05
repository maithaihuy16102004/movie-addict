using FilmAddict.Domain.Common;

namespace FilmAddict.Domain.Entities;

public class Genre : BaseEntity
{
    public int TmdbId { get; set; }
    public string Name { get; set; } = string.Empty;
    
    public ICollection<FilmGenre> FilmGenres { get; set; } = new List<FilmGenre>();
}
