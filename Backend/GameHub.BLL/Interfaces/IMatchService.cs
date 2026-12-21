using GameHub.BLL.DTOs;

namespace GameHub.BLL.Interfaces;

public interface IMatchService
{
    Task<List<MatchDto>> GetAllAsync();

    Task<MatchDto?> GetByIdAsync(int id);

    Task<MatchDto> CreateAsync(CreateMatchDto dto);
}