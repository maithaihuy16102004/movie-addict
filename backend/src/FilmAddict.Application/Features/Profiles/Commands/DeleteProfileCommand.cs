using MediatR;

namespace FilmAddict.Application.Features.Profiles.Commands;

public record DeleteProfileCommand(
    Guid ProfileId,
    int UserId
) : IRequest<Unit>;
