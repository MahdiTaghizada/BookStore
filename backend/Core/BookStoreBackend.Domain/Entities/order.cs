using System;
using System.Collections.Generic;

namespace BookStoreBackend.Persistence.Entities;

public partial class order
{
    public int id { get; set; }

    public int? book_id { get; set; }

    public string customer_phone { get; set; } = null!;

    public string? customer_note { get; set; }

    public decimal final_price { get; set; }

    public int status_id { get; set; } = 1;

    public DateTime? created_at { get; set; }

    public virtual book? book { get; set; }
    public virtual order_status? status { get; set; }
}
