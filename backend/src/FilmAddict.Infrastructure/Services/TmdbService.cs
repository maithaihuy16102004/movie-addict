using System.Text.Json;
using FilmAddict.Application.Common.Interfaces;
using Microsoft.Extensions.Configuration;

namespace FilmAddict.Infrastructure.Services;

public class TmdbService : ITmdbService
{
    private readonly HttpClient _httpClient;
    private readonly string _readAccessToken;
    private readonly string _baseUrl;

    public TmdbService(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _readAccessToken = configuration["TMDB:ReadAccessToken"]
            ?? throw new InvalidOperationException("TMDB:ReadAccessToken not configured");
        _baseUrl = configuration["TMDB:BaseUrl"] ?? "https://api.themoviedb.org/3";
    }

    public async Task<TmdbFilmResponse?> GetPopularFilmsAsync(int page = 1)
    {
        return await GetAsync<TmdbFilmResponse>($"/movie/popular?page={page}");
    }

    public async Task<TmdbFilmDetailResponse?> GetFilmByIdAsync(int tmdbId)
    {
        return await GetAsync<TmdbFilmDetailResponse>($"/movie/{tmdbId}?append_to_response=videos,credits");
    }

    public async Task<TmdbSearchResponse?> SearchFilmsAsync(string query, int page = 1)
    {
        var encodedQuery = Uri.EscapeDataString(query);
        return await GetAsync<TmdbSearchResponse>($"/search/movie?query={encodedQuery}&page={page}");
    }

    public async Task<TmdbGenreResponse?> GetGenresAsync()
    {
        return await GetAsync<TmdbGenreResponse>("/genre/movie/list");
    }

    public async Task<TmdbFilmResponse?> GetTopRatedFilmsAsync(int page = 1)
    {
        return await GetAsync<TmdbFilmResponse>($"/movie/top_rated?page={page}");
    }

    public async Task<TmdbFilmResponse?> GetTrendingFilmsAsync()
    {
        return await GetAsync<TmdbFilmResponse>("/trending/movie/week");
    }

    public async Task<TmdbFilmResponse?> GetSimilarFilmsAsync(int tmdbId)
    {
        return await GetAsync<TmdbFilmResponse>($"/movie/{tmdbId}/similar");
    }

    public async Task<TmdbFilmResponse?> DiscoverFilmsAsync(int? genreId = null, string? year = null, string? lang = null, string? region = null, CancellationToken ct = default)
    {
        var query = "";
        if (genreId.HasValue) query += $"&with_genres={genreId}";
        if (!string.IsNullOrEmpty(year)) query += $"&primary_release_year={year}";
        if (!string.IsNullOrEmpty(lang)) query += $"&with_original_language={lang}";
        if (!string.IsNullOrEmpty(region)) query += $"&region={region}";

        return await GetAsync<TmdbFilmResponse>($"/discover/movie?sort_by=popularity.desc{query}");
    }

    private async Task<T?> GetAsync<T>(string endpoint)
    {
        try
        {
            var url = $"{_baseUrl}{endpoint}";
            var request = new HttpRequestMessage(HttpMethod.Get, url);
            request.Headers.Add("Authorization", $"Bearer {_readAccessToken.Trim()}");

            var response = await _httpClient.SendAsync(request);
            
            if (response.StatusCode == System.Net.HttpStatusCode.Unauthorized)
            {
                Console.WriteLine($"[CRITICAL] TMDB 401 Unauthorized. Endpoint: {endpoint}");
                return default;
            }

            response.EnsureSuccessStatusCode();
            var content = await response.Content.ReadAsStringAsync();
            return JsonSerializer.Deserialize<T>(content, new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower
            });
        }
        catch (Exception ex)
        {
            Console.WriteLine($"TMDB API error: {ex.Message} | Endpoint: {endpoint}");
            return default;
        }
    }
}
