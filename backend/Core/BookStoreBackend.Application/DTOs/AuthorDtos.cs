namespace BookStoreBackend.Application.DTOs;

public class AuthorDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = null!;
    public bool IsActive { get; set; }
}

public class CreateAuthorDto
{
    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.MaxLength(255)]
    public string FullName { get; set; } = null!;
}

public class UpdateAuthorDto
{
    [System.ComponentModel.DataAnnotations.Required]
    [System.ComponentModel.DataAnnotations.MaxLength(255)]
    public string FullName { get; set; } = null!;

    public bool IsActive { get; set; } = true;
}
