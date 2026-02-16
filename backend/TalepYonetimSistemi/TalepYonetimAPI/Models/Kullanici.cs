namespace TalepYonetimAPI.Models
{
    public class Kullanici
    {
        public int Id { get; set; }
        public string AdSoyad { get; set; }
        public string Eposta { get; set; }
        public string SifreHash { get; set; }
        public string Rol { get; set; }
        public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;
    }
}
