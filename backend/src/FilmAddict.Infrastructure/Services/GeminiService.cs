using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Features.AI.DTOs;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace FilmAddict.Infrastructure.Services;

public class GeminiService : IGeminiService
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;
    private readonly string _baseUrl;
    private readonly ILogger<GeminiService> _logger;

    private const string SystemPrompt = 
        "You are a movie recommendation assistant for 'FilmAddict'. " +
        "Be cinematic, helpful, and concise. Suggest movies based on genres, actors, or moods. " +
        "If asked about the platform, explain that it's a premium cinematic experience.";

    public GeminiService(HttpClient httpClient, IConfiguration configuration, ILogger<GeminiService> logger)
    {
        _httpClient = httpClient;
        _logger = logger;
        _apiKey = configuration["Gemini:ApiKey"] ?? "";
        _baseUrl = configuration["Gemini:BaseUrl"] ?? "";
    }

    public async Task<string> ChatAsync(string message, IEnumerable<ChatMessage>? history = null, CancellationToken ct = default)
    {
        try
        {
            // ✅ Gemini API Spec: Use system_instruction for system role
            var requestBody = new
            {
                system_instruction = new
                {
                    parts = new[] { new { text = SystemPrompt } }
                },
                contents = BuildContents(message, history),
                generationConfig = new
                {
                    temperature = 0.7,
                    topK = 40,
                    topP = 0.95,
                    maxOutputTokens = 1024,
                }
            };

            var url = $"{_baseUrl}?key={_apiKey}";
            var content = new StringContent(JsonSerializer.Serialize(requestBody), Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync(url, content, ct);
            if (!response.IsSuccessStatusCode)
            {
                var errorBody = await response.Content.ReadAsStringAsync(ct);
                _logger.LogError("Gemini API error: {StatusCode} - {Body}", response.StatusCode, errorBody);
                return "I'm sorry, I'm having a bit of trouble thinking right now. Could you try again in a moment?";
            }

            var jsonResponse = await response.Content.ReadAsStringAsync(ct);
            var geminiResponse = JsonSerializer.Deserialize<GeminiResponse>(jsonResponse);

            return geminiResponse?.Candidates?.FirstOrDefault()?.Content?.Parts?.FirstOrDefault()?.Text ?? "I'm not sure how to respond to that.";
        }
        catch (OperationCanceledException)
        {
            throw;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Gemini Service unhandled error");
            return "Cinema is full of mysteries, and right now I'm facing one. Please try again later.";
        }
    }

    public async Task<MovieSearchIntent?> ExtractIntentAsync(string message, CancellationToken ct = default)
    {
        var prompt = $@"
        Extract movie search intent from this message: '{message}'
        Return a JSON object with:
        - Query: general search term or title (string)
        - Genre: a specific genre name if mentioned (string)
        - Year: a specific year if mentioned (number)
        - MinRating: a minimum rating if mentioned (0-10, number)
        - Language: ISO 639-1 code if a language/region is mentioned (e.g. 'ko' for Korean, 'vi' for Vietnamese) (string)
        - Explanation: A natural language sentence summarizing what you found (e.g. 'Showing Korean drama movies from 2022') (string)
        If not mentioned, leave null.
        ";

        try 
        {
            return await GetStructuredResponseAsync<MovieSearchIntent>(prompt, ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "ExtractIntent failed for message: {Message}", message);
            return null;
        }
    }

    public async Task<T?> GetStructuredResponseAsync<T>(string prompt, CancellationToken ct = default) where T : class, new()
    {
        var jsonPrompt = $"{prompt}\n\nReturn ONLY valid JSON. No markdown, no explanation.";
        
        var responseText = await ChatAsync(jsonPrompt, null, ct);
        
        if (string.IsNullOrWhiteSpace(responseText)) return null;

        // ✅ Robust Regex for JSON extraction
        var match = Regex.Match(responseText, @"```(?:json)?\s*([\s\S]*?)\s*```");
        var cleanJson = match.Success ? match.Groups[1].Value : responseText.Trim();

        try
        {
            return JsonSerializer.Deserialize<T>(cleanJson, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
        }
        catch (JsonException ex)
        {
            _logger.LogWarning(ex, "JSON parse failed. Raw: {Json}", cleanJson);
            return null;
        }
    }

    private static object[] BuildContents(string message, IEnumerable<ChatMessage>? history)
    {
        var contents = new List<object>();

        if (history != null)
        {
            foreach (var h in history)
            {
                contents.Add(new
                {
                    role = h.Role, // "user" or "model"
                    parts = new[] { new { text = h.Content } }
                });
            }
        }

        contents.Add(new
        {
            role = "user",
            parts = new[] { new { text = message } }
        });

        return contents.ToArray();
    }
}

public class GeminiResponse
{
    [JsonPropertyName("candidates")]
    public List<Candidate>? Candidates { get; set; }
}

public class Candidate
{
    [JsonPropertyName("content")]
    public Content? Content { get; set; }
}

public class Content
{
    [JsonPropertyName("parts")]
    public List<Part>? Parts { get; set; }
}

public class Part
{
    [JsonPropertyName("text")]
    public string? Text { get; set; }
}
