using GameHub.BLL.DTOs;
using GameHub.BLL.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GameHub.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class PlayersController : ControllerBase
{
    private readonly IPlayerService _service;

    public PlayersController(IPlayerService service)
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
        var player = await _service.GetByIdAsync(id);

        if (player == null)
            return NotFound("Player not found.");

        return Ok(player);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreatePlayerDto dto)
    {
        if (dto.Username.Trim().Length < 3)
            return BadRequest("Username is too short.");

        var player = await _service.CreateAsync(dto);

        if (player == null)
            return Conflict("Username already exists.");

        return CreatedAtAction(
            nameof(GetById),
            new { id = player.PlayerId },
            player);
    }
}