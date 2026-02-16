using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TalepYonetimAPI.Data;
using TalepYonetimAPI.Models;

namespace TalepYonetimAPI.Controllers;

[ApiController]
[Route("api/talepler/{talepId}/mesajlar")]
[Authorize]
public class TalepMesajController : ControllerBase
{
    private readonly UygulamaDbContext _context;

    public TalepMesajController(UygulamaDbContext context)
    {
        _context = context;
    }

    // Mesaj Ekle
    [HttpPost]
    public IActionResult MesajEkle(int talepId, [FromBody] string mesaj)
    {
        var talep = _context.Talepler.FirstOrDefault(t => t.Id == talepId);
        if (talep == null)
            return NotFound("Talep bulunamadı.");

        var kullaniciId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

        var yeniMesaj = new TalepMesaj
        {
            TalepId = talepId,
            GonderenKullaniciId = kullaniciId,
            Mesaj = mesaj,
            OlusturulmaTarihi = DateTime.Now
        };

        _context.TalepMesajlari.Add(yeniMesaj);
        _context.SaveChanges();

        return Ok(yeniMesaj);
    }

    // Mesajları Listele
    [HttpGet]
    public IActionResult MesajlariGetir(int talepId)
    {
        var talep = _context.Talepler.FirstOrDefault(t => t.Id == talepId);
        if (talep == null)
            return NotFound("Talep bulunamadı.");

        var mesajlar = _context.TalepMesajlari
            .Where(m => m.TalepId == talepId)
            .OrderBy(m => m.OlusturulmaTarihi)
            .ToList();

        return Ok(mesajlar);
    }
}
