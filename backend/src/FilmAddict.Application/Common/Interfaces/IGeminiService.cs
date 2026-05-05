using FilmAddict.Application.Features.AI.DTOs;

namespace FilmAddict.Application.Common.Interfaces;

public interface IGeminiService
{
    Task<string> ChatAsync(string message, IEnumerable<ChatMessage>? history = null, CancellationToken ct = default);
    Task<MovieSearchIntent?> ExtractIntentAsync(string message, CancellationToken ct = default);
    Task<T?> GetStructuredResponseAsync<T>(string prompt, CancellationToken ct = default) where T : class, new();
}

public record ChatMessage(string Role, string Content);
