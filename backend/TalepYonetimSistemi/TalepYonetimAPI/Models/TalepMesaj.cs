namespace TalepYonetimAPI.Models;

public class TalepMesaj
{
    public int Id { get; set; }
    public int TalepId { get; set; }
    public int GonderenKullaniciId { get; set; }
    public string Mesaj { get; set; }
    public DateTime OlusturulmaTarihi { get; set; } = DateTime.Now;
}
