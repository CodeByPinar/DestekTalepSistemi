namespace TalepYonetimAPI.Models
{
    public class Talep
    {
        public int Id { get; set; }
        public string Baslik { get; set; }
        public string Aciklama { get; set; }
        public int OlusturanKullaniciId { get; set; }
        public int? AtananPersonelId { get; set; }
        public string Oncelik { get; set; }
        public string Durum { get; set; } = "Açık";
        public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;
        public DateTime? GuncellenmeTarihi { get; set; }
    }
}
