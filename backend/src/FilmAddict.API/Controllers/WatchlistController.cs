using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MediatR;
using FilmAddict.Application.Features.Watchlist.Commands;
using FilmAddict.Application.Features.Watchlist.Queries;
using FilmAddict.Application.Features.Films.DTOs;
using FilmAddict.Application.Common.Models;

namespace FilmAddict.API.Controllers;

[ApiController]
[Route("api/watchlist")]
[Authorize]
public class WatchlistController : ControllerBase
{
    private readonly IMediator _mediator;

    public WatchlistController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    [ProducesResponseType(typeof(Result<List<FilmDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetUserWatchlist()
    {
        var userIdString = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdString) || !int.TryParse(userIdString, out var userId))
            return Unauthorized();

        var query = new GetUserWatchlistQuery(userId);
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }

    [HttpPost("{tmdbId}")]
    [ProducesResponseType(typeof(Result<bool>), StatusCodes.Status200OK)]
    public async Task<IActionResult> AddToWatchlist(int tmdbId)
    {
        var userIdString = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdString) || !int.TryParse(userIdString, out var userId))
            return Unauthorized();

        var command = new AddToWatchlistCommand(userId, tmdbId);
        var result = await _mediator.Send(command);

        return result.Succeeded ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("{tmdbId}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public async Task<IActionResult> RemoveFromWatchlist(int tmdbId)
    {
        var userIdString = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (string.IsNullOrEmpty(userIdString) || !int.TryParse(userIdString, out var userId))
            return Unauthorized();

        var command = new RemoveFromWatchlistCommand(userId, tmdbId);
        var result = await _mediator.Send(command);

        return result.Succeeded ? Ok(result) : BadRequest(result);
    }
}
