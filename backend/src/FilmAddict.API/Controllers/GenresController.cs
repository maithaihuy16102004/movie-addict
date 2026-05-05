using Microsoft.AspNetCore.Mvc;
using MediatR;
using FilmAddict.Application.Features.Genres.Queries;
using FilmAddict.Application.Features.Films.DTOs;
using FilmAddict.Application.Common.Models;

namespace FilmAddict.API.Controllers;

[ApiController]
[Route("api/genres")]
public class GenresController : ControllerBase
{
    private readonly IMediator _mediator;

    public GenresController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    [ProducesResponseType(typeof(Result<List<GenreDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetGenres()
    {
        var query = new GetGenresQuery();
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }
}
