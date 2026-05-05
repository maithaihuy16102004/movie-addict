using FilmAddict.Application.Features.Auth.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Auth.Commands;

public record RegisterCommand(
    string Email,
    string Username,
    string Password,
    string DisplayName
) : IRequest<AuthResponse>;
