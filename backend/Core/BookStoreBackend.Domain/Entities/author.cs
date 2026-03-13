using System;
using System.Collections.Generic;

namespace BookStoreBackend.Persistence.Entities;

public partial class author
{
    public int id { get; set; }

    public string full_name { get; set; } = null!;

    public bool is_active { get; set; } = true;

    public virtual ICollection<book> books { get; set; } = new List<book>();
}
