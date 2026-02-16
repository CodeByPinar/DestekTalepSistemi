using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using TalepYonetimAPI.Data;
using TalepYonetimAPI.Models;

namespace TalepYonetimAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TaleplerController : ControllerBase
{
    private readonly UygulamaDbContext _context;

    public TaleplerController(UygulamaDbContext context)
    {
        _context = context;
    }

    // Yeni Talep Oluştur
    [HttpPost]
    public IActionResult TalepOlustur(Talep model)
    {
        var kullaniciId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

        model.OlusturanKullaniciId = kullaniciId;
        model.Durum = "Açık";
        model.OlusturulmaTarihi = DateTime.Now;

        _context.Talepler.Add(model);
        _context.SaveChanges();

        return Ok(model);
    }

    // Talep Listeleme
    [HttpGet]
    public IActionResult TalepleriGetir()
    {
        var rol = User.FindFirstValue(ClaimTypes.Role);
        var kullaniciId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

        if (rol == "Yönetici" || rol == "DestekPersoneli")
        {
            return Ok(_context.Talepler.ToList());
        }

        // Normal kullanıcı sadece kendi taleplerini görür
        var kendiTalepleri = _context.Talepler
            .Where(t => t.OlusturanKullaniciId == kullaniciId)
            .ToList();

        return Ok(kendiTalepleri);
    }

    // Talep Detay
    [HttpGet("{id}")]
    public IActionResult TalepDetay(int id)
    {
        var talep = _context.Talepler.FirstOrDefault(t => t.Id == id);

        if (talep == null)
            return NotFound("Talep bulunamadı.");

        return Ok(talep);
    }

    // Durum Güncelle
    [HttpPut("{id}/durum")]
    [Authorize(Roles = "Yönetici,DestekPersoneli")]
    public IActionResult DurumGuncelle(int id, [FromBody] string yeniDurum)
    {
        var talep = _context.Talepler.FirstOrDefault(t => t.Id == id);

        if (talep == null)
            return NotFound("Talep bulunamadı.");

        talep.Durum = yeniDurum;
        talep.GuncellenmeTarihi = DateTime.Now;

        _context.SaveChanges();

        return Ok(talep);
    }

    // Talep Atama
    [HttpPut("{id}/ata")]
    [Authorize(Roles = "Yönetici")]
    public IActionResult TalepAta(int id, [FromBody] int personelId)
    {
        var talep = _context.Talepler.FirstOrDefault(t => t.Id == id);

        if (talep == null)
            return NotFound("Talep bulunamadı.");

        talep.AtananPersonelId = personelId;
        talep.Durum = "Atandı";

        _context.SaveChanges();

        return Ok(talep);
    }
}
