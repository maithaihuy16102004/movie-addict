using FilmAddict.Application.Common.Interfaces;

namespace FilmAddict.Application.Features.AI.DTOs;

public class ChatResponse
{
    public string Response { get; set; } = string.Empty;
    public MovieSearchIntent? Intent { get; set; }
    public List<TmdbFilm>? Movies { get; set; }
}
