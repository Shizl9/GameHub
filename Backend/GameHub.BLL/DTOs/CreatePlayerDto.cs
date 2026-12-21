using System.ComponentModel.DataAnnotations;

namespace GameHub.BLL.DTOs;

public class CreatePlayerDto
{
    [Required]
    [StringLength(50, MinimumLength = 3)]
    public string Username { get; set; } = string.Empty;
}