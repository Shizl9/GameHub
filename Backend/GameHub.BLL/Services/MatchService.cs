using GameHub.BLL.DTOs;
using GameHub.BLL.Interfaces;
using GameHub.DAL.Entities;
using GameHub.DAL.Interfaces;

namespace GameHub.BLL.Services;

public class MatchService : IMatchService
{
    private readonly IMatchRepository _repository;

    public MatchService(IMatchRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<MatchDto>> GetAllAsync()
    {
        var matches = await _repository.GetAllAsync();

        return matches.Select(MapToDto).ToList();
    }

    public async Task<MatchDto?> GetByIdAsync(int id)
    {
        var match = await _repository.GetByIdAsync(id);

        return match == null ? null : MapToDto(match);
    }

    public async Task<MatchDto> CreateAsync(CreateMatchDto dto)
    {
        var match = new Match
        {
            MatchName = dto.MatchName.Trim(),
            Status = "Pending",
            CreatedAt = DateTime.UtcNow
        };

        var createdMatch = await _repository.CreateAsync(match);

        return MapToDto(createdMatch);
    }

    private static MatchDto MapToDto(Match match)
    {
        return new MatchDto
        {
            MatchId = match.MatchId,
            MatchName = match.MatchName,
            Status = match.Status,
            CreatedAt = match.CreatedAt
        };
    }
}