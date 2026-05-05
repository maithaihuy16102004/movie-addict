using Microsoft.AspNetCore.Mvc;
using MediatR;
using FilmAddict.Application.Features.Films.Queries;
using FilmAddict.Application.Features.Films.DTOs;
using FilmAddict.Application.Common.Models;

namespace FilmAddict.API.Controllers;

[ApiController]
[Route("api/films")]
public class FilmsController : ControllerBase
{
    private readonly IMediator _mediator;

    public FilmsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    [ProducesResponseType(typeof(Result<FilmsResponseDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetPopularFilms([FromQuery] int page = 1)
    {
        var query = new GetPopularFilmsQuery(page);
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }

    [HttpGet("{id}")]
    [ProducesResponseType(typeof(Result<FilmDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetFilmById(int id)
    {
        var query = new GetFilmByIdQuery(id);
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : NotFound(result);
    }

    [HttpGet("featured")]
    [ProducesResponseType(typeof(Result<List<FilmDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetFeaturedFilms()
    {
        var query = new GetFeaturedFilmsQuery();
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }

    [HttpGet("trending")]
    [ProducesResponseType(typeof(Result<List<FilmDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetTrendingFilms()
    {
        var query = new GetTrendingFilmsQuery();
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }

    [HttpGet("search")]
    [ProducesResponseType(typeof(Result<List<FilmDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> SearchFilms([FromQuery] string query, [FromQuery] int page = 1)
    {
        var searchQuery = new GetSearchFilmsQuery(query, page);
        var result = await _mediator.Send(searchQuery);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }

    [HttpGet("{id}/similar")]
    [ProducesResponseType(typeof(Result<List<FilmDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetSimilarFilms(int id)
    {
        var query = new GetSimilarFilmsQuery(id);
        var result = await _mediator.Send(query);
        return result.Succeeded ? Ok(result) : BadRequest(result);
    }
}
