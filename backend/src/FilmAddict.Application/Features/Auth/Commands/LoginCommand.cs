using FilmAddict.Application.Features.Auth.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Auth.Commands;

public record LoginCommand(string Email, string Password) : IRequest<AuthResponse?>;
