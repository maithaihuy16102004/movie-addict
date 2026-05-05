using FilmAddict.Application.Common.Interfaces;
using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.AI.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace FilmAddict.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly IGeminiService _geminiService;
    private readonly ITmdbService _tmdbService;

    public ChatController(IGeminiService geminiService, ITmdbService tmdbService)
    {
        _geminiService = geminiService;
        _tmdbService = tmdbService;
    }

    [HttpPost]
    [ProducesResponseType(typeof(Result<ChatResponse>), StatusCodes.Status200OK)]
    public async Task<IActionResult> Chat([FromBody] ChatRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest(Result<ChatResponse>.Failure("Message is required"));
        }

        // 1. Get Chat Response from Gemini
        var aiResponse = await _geminiService.ChatAsync(request.Message, ct: ct);
        
        // 2. Extract Intent (genres, keywords, etc.)
        var intent = await _geminiService.ExtractIntentAsync(request.Message, ct);
        
        List<TmdbFilm>? movies = null;
        
        // 3. If AI found a search intent, fetch from TMDB
        if (intent != null)
        {
            // Simple mapping from Genre Name (AI) to TMDB ID
            int? genreId = null;
            if (!string.IsNullOrEmpty(intent.Genre))
            {
                var g = intent.Genre.ToLower();
                if (g.Contains("hành động") || g.Contains("action")) genreId = 28;
                else if (g.Contains("phiêu lưu") || g.Contains("adventure")) genreId = 12;
                else if (g.Contains("hoạt hình") || g.Contains("animation")) genreId = 16;
                else if (g.Contains("hài") || g.Contains("comedy")) genreId = 35;
                else if (g.Contains("tội phạm") || g.Contains("crime")) genreId = 80;
                else if (g.Contains("tài liệu") || g.Contains("documentary")) genreId = 99;
                else if (g.Contains("chính kịch") || g.Contains("drama")) genreId = 18;
                else if (g.Contains("gia đình") || g.Contains("family")) genreId = 10751;
                else if (g.Contains("viễn tưởng") || g.Contains("fantasy") || g.Contains("sci-fi")) genreId = 878;
                else if (g.Contains("lịch sử") || g.Contains("history")) genreId = 36;
                else if (g.Contains("kinh dị") || g.Contains("horror")) genreId = 27;
                else if (g.Contains("âm nhạc") || g.Contains("music")) genreId = 10402;
                else if (g.Contains("bí ẩn") || g.Contains("mystery")) genreId = 9648;
                else if (g.Contains("lãng mạn") || g.Contains("tình cảm") || g.Contains("romance")) genreId = 10749;
                else if (g.Contains("giật gân") || g.Contains("thriller")) genreId = 53;
            }

            var tmdbResults = await _tmdbService.DiscoverFilmsAsync(
                genreId: genreId,
                year: intent.Year?.ToString(),
                lang: intent.Language,
                ct: ct
            );
            
            movies = tmdbResults?.Results;
        }

        var chatResponse = new ChatResponse
        {
            Response = aiResponse,
            Intent = intent,
            Movies = movies
        };

        return Ok(Result<ChatResponse>.Success(chatResponse));
    }

    [HttpPost("intent")]
    [ProducesResponseType(typeof(Result<MovieSearchIntent>), StatusCodes.Status200OK)]
    public async Task<IActionResult> ExtractIntent([FromBody] ChatRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest(Result<MovieSearchIntent>.Failure("Message is required"));
        }

        var intent = await _geminiService.ExtractIntentAsync(request.Message, ct);
        
        return Ok(Result<MovieSearchIntent>.Success(intent));
    }
}
