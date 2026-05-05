using FilmAddict.Application.Features.Auth.DTOs;
using MediatR;

namespace FilmAddict.Application.Features.Auth.Commands;

public record RefreshTokenCommand(string AccessToken, string RefreshToken) : IRequest<AuthResponse?>;
