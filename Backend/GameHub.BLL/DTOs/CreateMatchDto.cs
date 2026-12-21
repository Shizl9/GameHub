using System.ComponentModel.DataAnnotations;

namespace GameHub.BLL.DTOs;

public class CreateMatchDto
{
    [Required]
    [StringLength(100, MinimumLength = 3)]
    public string MatchName { get; set; } = string.Empty;
}