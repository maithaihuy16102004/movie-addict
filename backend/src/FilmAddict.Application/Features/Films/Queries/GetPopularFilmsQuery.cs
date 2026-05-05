using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Films.Queries;

public record GetPopularFilmsQuery(int Page = 1) : IRequest<Result<FilmsResponseDto>>;
