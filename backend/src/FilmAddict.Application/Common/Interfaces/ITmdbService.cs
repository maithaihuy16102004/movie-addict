using System.Text.Json.Serialization;

namespace FilmAddict.Application.Common.Interfaces;

public interface ITmdbService
{
    Task<TmdbFilmResponse?> GetPopularFilmsAsync(int page = 1);
    Task<TmdbFilmDetailResponse?> GetFilmByIdAsync(int tmdbId);
    Task<TmdbSearchResponse?> SearchFilmsAsync(string query, int page = 1);
    Task<TmdbGenreResponse?> GetGenresAsync();
    Task<TmdbFilmResponse?> GetTopRatedFilmsAsync(int page = 1);
    Task<TmdbFilmResponse?> GetTrendingFilmsAsync();
    Task<TmdbFilmResponse?> GetSimilarFilmsAsync(int tmdbId);
    Task<TmdbFilmResponse?> DiscoverFilmsAsync(int? genreId = null, string? year = null, string? lang = null, string? region = null, CancellationToken ct = default);
}

// DTOs for TMDB responses
public record TmdbFilmResponse(
    [property: JsonPropertyName("page")] int Page,
    [property: JsonPropertyName("results")] List<TmdbFilm> Results,
    [property: JsonPropertyName("total_pages")] int TotalPages,
    [property: JsonPropertyName("total_results")] int TotalResults
);

public record TmdbFilm(
    [property: JsonPropertyName("id")] int Id,
    [property: JsonPropertyName("title")] string Title,
    [property: JsonPropertyName("overview")] string Overview,
    [property: JsonPropertyName("poster_path")] string? PosterPath,
    [property: JsonPropertyName("backdrop_path")] string? BackdropPath,
    [property: JsonPropertyName("release_date")] string? ReleaseDate,
    [property: JsonPropertyName("runtime")] int? Runtime,
    [property: JsonPropertyName("vote_average")] decimal VoteAverage,
    [property: JsonPropertyName("genre_ids")] List<int>? GenreIds,
    [property: JsonPropertyName("genres")] List<TmdbGenre>? Genres,
    [property: JsonPropertyName("credits")] TmdbCredits? Credits,
    [property: JsonPropertyName("videos")] TmdbVideos? Videos
);

public record TmdbGenre(
    [property: JsonPropertyName("id")] int Id, 
    [property: JsonPropertyName("name")] string Name
);

public record TmdbCredits(
    [property: JsonPropertyName("crew")] List<TmdbCrew> Crew
);

public record TmdbCrew(
    [property: JsonPropertyName("job")] string Job, 
    [property: JsonPropertyName("name")] string Name
);

public record TmdbVideos(
    [property: JsonPropertyName("results")] List<TmdbVideo> Results
);

public record TmdbVideo(
    [property: JsonPropertyName("key")] string Key, 
    [property: JsonPropertyName("site")] string Site, 
    [property: JsonPropertyName("type")] string Type
);

public record TmdbFilmDetailResponse(
    [property: JsonPropertyName("id")] int Id,
    [property: JsonPropertyName("title")] string Title,
    [property: JsonPropertyName("overview")] string Overview,
    [property: JsonPropertyName("poster_path")] string? PosterPath,
    [property: JsonPropertyName("backdrop_path")] string? BackdropPath,
    [property: JsonPropertyName("release_date")] string? ReleaseDate,
    [property: JsonPropertyName("runtime")] int? Runtime,
    [property: JsonPropertyName("vote_average")] decimal VoteAverage,
    [property: JsonPropertyName("genres")] List<TmdbGenre>? Genres,
    [property: JsonPropertyName("credits")] TmdbCredits? Credits,
    [property: JsonPropertyName("videos")] TmdbVideos? Videos
);

public record TmdbSearchResponse(
    [property: JsonPropertyName("page")] int Page,
    [property: JsonPropertyName("results")] List<TmdbFilm> Results,
    [property: JsonPropertyName("total_pages")] int TotalPages,
    [property: JsonPropertyName("total_results")] int TotalResults
);

public record TmdbGenreResponse(
    [property: JsonPropertyName("genres")] List<TmdbGenre> Genres
);
