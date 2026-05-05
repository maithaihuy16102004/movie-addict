using FilmAddict.Application.Common.Models;
using FilmAddict.Application.Features.Films.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Films.Queries;

public record GetFeaturedFilmsQuery : IRequest<Result<List<FilmDto>>>;
