namespace FilmAddict.Application.Features.AI.DTOs;

public class MovieSearchIntent
{
    public string? Query { get; set; }
    public string? Genre { get; set; }
    public int? Year { get; set; }
    public double? MinRating { get; set; }
    public string? Language { get; set; }
    public string? Explanation { get; set; }
}
