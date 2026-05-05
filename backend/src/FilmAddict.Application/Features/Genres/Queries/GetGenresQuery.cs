using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Genres.Queries;

public record GetGenresQuery : IRequest<Result<List<GenreDto>>>;
