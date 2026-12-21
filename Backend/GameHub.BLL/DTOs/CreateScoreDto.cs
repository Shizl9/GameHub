using System.ComponentModel.DataAnnotations;

namespace GameHub.BLL.DTOs;

public class CreateScoreDto
{
    [Range(1, int.MaxValue)]
    public int PlayerId { get; set; }

    [Range(1, int.MaxValue)]
    public int MatchId { get; set; }

    [Range(0, 1000000)]
    public int Points { get; set; }
}