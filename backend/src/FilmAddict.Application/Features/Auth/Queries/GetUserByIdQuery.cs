using FilmAddict.Application.Features.Auth.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Auth.Queries;

public record GetUserByIdQuery(int Id) : IRequest<UserDto?>;
