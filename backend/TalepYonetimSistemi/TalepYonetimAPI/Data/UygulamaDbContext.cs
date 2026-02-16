using Microsoft.EntityFrameworkCore;
using TalepYonetimAPI.Models;

namespace TalepYonetimAPI.Data
{
    public class UygulamaDbContext : DbContext
    {
        public UygulamaDbContext(DbContextOptions<UygulamaDbContext> options) : base(options)
        {
        }
        public DbSet<Talep> Talepler { get; set; }
        public DbSet<Kullanici> Kullanicilar { get; set; }
        public DbSet<TalepMesaj> TalepMesajlari { get; set; }
    }
}
