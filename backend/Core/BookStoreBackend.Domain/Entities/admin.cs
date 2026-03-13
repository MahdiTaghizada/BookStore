using System;
using System.Collections.Generic;

namespace BookStoreBackend.Persistence.Entities;

public partial class admin
{
    public int id { get; set; }

    public string username { get; set; } = null!;

    public string password_hash { get; set; } = null!;

    public string? full_name { get; set; }

    public DateTime? last_login { get; set; }

    public DateTime? created_at { get; set; }
}
