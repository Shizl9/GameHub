using System;
using System.Collections.Generic;
using System.Text;

namespace GameHub.BLL.DTOs
{
    public class PlayerDto
    {
        public int PlayerId { get; set; }

        public string Username { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }

        public bool IsActive { get; set; }
    }
}
