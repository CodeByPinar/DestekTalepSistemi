using Microsoft.AspNetCore.Mvc;
using TalepYonetimAPI.Data;
using TalepYonetimAPI.Models;
using TalepYonetimAPI.DTOs;
using BCrypt.Net;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace TalepYonetimAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class KimlikController : ControllerBase
{
    private readonly UygulamaDbContext _context;
    private readonly IConfiguration _configuration;

    public KimlikController(UygulamaDbContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    [HttpPost("kayit")]
    public IActionResult Kayit(KayitDto dto)
    {
        if (_context.Kullanicilar.Any(x => x.Eposta == dto.Eposta))
            return BadRequest("Bu e-posta zaten kayıtlı.");

        var kullanici = new Kullanici
        {
            AdSoyad = dto.AdSoyad,
            Eposta = dto.Eposta,
            SifreHash = BCrypt.Net.BCrypt.HashPassword(dto.Sifre),
            Rol = "Kullanıcı"
        };

        _context.Kullanicilar.Add(kullanici);
        _context.SaveChanges();

        return Ok("Kayıt başarılı.");
    }

    [HttpPost("giris")]
    public IActionResult Giris(GirisDto dto)
    {
        var kullanici = _context.Kullanicilar
            .FirstOrDefault(x => x.Eposta == dto.Eposta);

        if (kullanici == null ||
            !BCrypt.Net.BCrypt.Verify(dto.Sifre, kullanici.SifreHash))
            return Unauthorized("E-posta veya şifre hatalı.");

        var token = TokenOlustur(kullanici);

        return Ok(new { token });
    }

    private string TokenOlustur(Kullanici kullanici)
    {
        var jwtAyarlari = _configuration.GetSection("Jwt");
        var anahtar = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtAyarlari["Anahtar"])
        );

        var kimlikBilgileri = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, kullanici.Id.ToString()),
            new Claim(ClaimTypes.Email, kullanici.Eposta),
            new Claim(ClaimTypes.Role, kullanici.Rol)
        };

        var token = new JwtSecurityToken(
            issuer: jwtAyarlari["Issuer"],
            audience: jwtAyarlari["Audience"],
            claims: kimlikBilgileri,
            expires: DateTime.Now.AddHours(2),
            signingCredentials: new SigningCredentials(anahtar, SecurityAlgorithms.HmacSha256)
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
