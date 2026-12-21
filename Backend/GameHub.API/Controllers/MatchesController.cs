using GameHub.BLL.DTOs;
using GameHub.BLL.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GameHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MatchesController : ControllerBase
{
    private readonly IMatchService _service;

    public MatchesController(IMatchService service)
    {
        _service = service;
    }

    [HttpGet]
    [ProducesResponseType(200)]
    public async Task<IActionResult> GetAll()
    {
        var matches = await _service.GetAllAsync();

        return Ok(matches);
    }

    [HttpGet("{id}")]
    [ProducesResponseType(200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> GetById(int id)
    {
        var match = await _service.GetByIdAsync(id);

        if (match == null)
            return NotFound("Match not found.");

        return Ok(match);
    }

    [HttpPost]
    [ProducesResponseType(201)]
    [ProducesResponseType(400)]
    public async Task<IActionResult> Create(CreateMatchDto dto)
    {
        if (dto.MatchName.Trim().Length < 3)
            return BadRequest("Match name must contain at least 3 characters.");

        var match = await _service.CreateAsync(dto);

        return CreatedAtAction(
            nameof(GetById),
            new { id = match.MatchId },
            match
        );
    }
}