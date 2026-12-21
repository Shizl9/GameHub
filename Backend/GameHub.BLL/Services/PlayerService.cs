using GameHub.BLL.DTOs;
using GameHub.BLL.Interfaces;
using GameHub.DAL.Entities;
using GameHub.DAL.Interfaces;

namespace GameHub.BLL.Services;

public class PlayerService : IPlayerService
{
    private readonly IPlayerRepository _repository;

    public PlayerService(IPlayerRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<PlayerDto>> GetAllAsync()
    {
        var players = await _repository.GetAllAsync();

        return players.Select(MapToDto).ToList();
    }

    public async Task<PlayerDto?> GetByIdAsync(int id)
    {
        var player = await _repository.GetByIdAsync(id);

        return player == null ? null : MapToDto(player);
    }

    public async Task<PlayerDto?> CreateAsync(CreatePlayerDto dto)
    {
        var username = dto.Username.Trim();

        if (username.Length < 3)
            throw new ArgumentException("Username is too short.");

        if (await _repository.UsernameExistsAsync(username))
            return null;

        var player = new Player
        {
            Username = username,
            CreatedAt = DateTime.UtcNow,
            IsActive = true
        };

        var createdPlayer = await _repository.CreateAsync(player);

        return MapToDto(createdPlayer);
    }

    private static PlayerDto MapToDto(Player player)
    {
        return new PlayerDto
        {
            PlayerId = player.PlayerId,
            Username = player.Username,
            CreatedAt = player.CreatedAt,
            IsActive = player.IsActive
        };
    }
}