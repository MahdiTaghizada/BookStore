using System;
using System.Collections.Generic;

namespace BookStoreBackend.Persistence.Entities;

public partial class book
{
    public int id { get; set; }

    public string title { get; set; } = null!;

    public int? author_id { get; set; }

    public int? category_id { get; set; }

    public string? description { get; set; }

    public string? image_url { get; set; }

    public decimal regular_price { get; set; }

    public decimal? discount_price { get; set; }

    public int? stock_count { get; set; }

    public bool? is_active { get; set; }

    public DateTime? created_at { get; set; }

    public virtual author? author { get; set; }

    public virtual category? category { get; set; }

    public virtual ICollection<order> orders { get; set; } = new List<order>();
}
