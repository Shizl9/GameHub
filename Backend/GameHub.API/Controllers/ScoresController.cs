using GameHub.BLL.DTOs;
using GameHub.BLL.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GameHub.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ScoresController : ControllerBase
{
    private readonly IScoreService _service;

    public ScoresController(IScoreService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        return Ok(await _service.GetAllAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var score = await _service.GetByIdAsync(id);

        if (score == null)
            return NotFound("Score not found.");

        return Ok(score);
    }

    [HttpPost]
    [ProducesResponseType(201)]
    [ProducesResponseType(400)]
    [ProducesResponseType(404)]
    [ProducesResponseType(409)]
    public async Task<IActionResult> Create(
        CreateScoreDto dto)
    {
        var result = await _service.CreateAsync(dto);

        if (result.Error == "Player not found." ||
            result.Error == "Match not found.")
            return NotFound(result.Error);

        if (result.Error == "Score already exists.")
            return Conflict(result.Error);

        if (result.Error != null)
            return BadRequest(result.Error);

        return CreatedAtAction(
            nameof(GetById),
            new { id = result.Score!.ScoreId },
            result.Score
        );
    }

    [HttpGet("leaderboard")]
    public async Task<IActionResult> GetLeaderboard()
    {
        var leaderboard = await _service
            .GetLeaderboardAsync();

        return Ok(leaderboard);
    }
}