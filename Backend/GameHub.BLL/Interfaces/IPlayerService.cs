using GameHub.BLL.DTOs;

namespace GameHub.BLL.Interfaces;

public interface IPlayerService
{
    Task<List<PlayerDto>> GetAllAsync();

    Task<PlayerDto?> GetByIdAsync(int id);

    Task<PlayerDto?> CreateAsync(CreatePlayerDto dto);
}