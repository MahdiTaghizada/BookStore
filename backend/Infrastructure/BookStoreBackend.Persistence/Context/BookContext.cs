using System;
using System.Collections.Generic;
using BookStoreBackend.Persistence.Entities;
using Microsoft.EntityFrameworkCore;

namespace BookStoreBackend.Persistence.Context;

public partial class BookContext : DbContext
{
    public BookContext()
    {
    }

    public BookContext(DbContextOptions<BookContext> options)
        : base(options)
    {
    }

    public virtual DbSet<admin> admins { get; set; }

    public virtual DbSet<author> authors { get; set; }

    public virtual DbSet<book> books { get; set; }

    public virtual DbSet<category> categories { get; set; }

    public virtual DbSet<order> orders { get; set; }

    public virtual DbSet<order_status> order_statuses { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<admin>(entity =>
        {
            entity.HasKey(e => e.id).HasName("admins_pkey");

            entity.HasIndex(e => e.username, "admins_username_key").IsUnique();

            entity.Property(e => e.created_at)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("timestamp without time zone");
            entity.Property(e => e.full_name).HasMaxLength(100);
            entity.Property(e => e.last_login).HasColumnType("timestamp without time zone");
            entity.Property(e => e.username).HasMaxLength(50);
        });

        modelBuilder.Entity<author>(entity =>
        {
            entity.HasKey(e => e.id).HasName("authors_pkey");

            entity.Property(e => e.full_name).HasMaxLength(255);
            entity.Property(e => e.is_active).HasDefaultValue(true);
        });

        modelBuilder.Entity<book>(entity =>
        {
            entity.HasKey(e => e.id).HasName("books_pkey");

            entity.Property(e => e.created_at)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("timestamp without time zone");
            entity.Property(e => e.discount_price).HasPrecision(10, 2);
            entity.Property(e => e.image_url).HasMaxLength(500);
            entity.Property(e => e.is_active).HasDefaultValue(true);
            entity.Property(e => e.regular_price).HasPrecision(10, 2);
            entity.Property(e => e.stock_count).HasDefaultValue(0);
            entity.Property(e => e.title).HasMaxLength(255);

            entity.HasOne(d => d.author).WithMany(p => p.books)
                .HasForeignKey(d => d.author_id)
                .OnDelete(DeleteBehavior.SetNull)
                .HasConstraintName("books_author_id_fkey");

            entity.HasOne(d => d.category).WithMany(p => p.books)
                .HasForeignKey(d => d.category_id)
                .OnDelete(DeleteBehavior.SetNull)
                .HasConstraintName("books_category_id_fkey");
        });

        modelBuilder.Entity<category>(entity =>
        {
            entity.HasKey(e => e.id).HasName("categories_pkey");

            entity.HasIndex(e => e.name, "categories_name_key").IsUnique();

            entity.Property(e => e.name).HasMaxLength(100);
            entity.Property(e => e.is_active).HasDefaultValue(true);
        });

        modelBuilder.Entity<order>(entity =>
        {
            entity.HasKey(e => e.id).HasName("orders_pkey");

            entity.Property(e => e.created_at)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("timestamp without time zone");
            entity.Property(e => e.customer_phone).HasMaxLength(20);
            entity.Property(e => e.final_price).HasPrecision(10, 2);
            entity.Property(e => e.status_id).HasDefaultValue(1);

            entity.HasOne(d => d.book).WithMany(p => p.orders)
                .HasForeignKey(d => d.book_id)
                .HasConstraintName("orders_book_id_fkey");

            entity.HasOne(d => d.status).WithMany(p => p.orders)
                .HasForeignKey(d => d.status_id)
                .HasConstraintName("orders_status_id_fkey");
        });

        modelBuilder.Entity<order_status>(entity =>
        {
            entity.HasKey(e => e.id).HasName("order_statuses_pkey");

            entity.HasIndex(e => e.name, "order_statuses_name_key").IsUnique();

            entity.Property(e => e.name).HasMaxLength(50);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
