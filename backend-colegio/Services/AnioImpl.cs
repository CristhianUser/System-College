using backend_colegio.DataContext;
using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;
using backend_colegio.Entidades;
using backend_colegio.Services.Interfaces;

namespace backend_colegio.Services;

public class AnioService(ColegioDbContext db) : IAnio
{
    public async Task<string> crearAnio(anioRequest anioRequest)
    {
        var anio = new Anio
        {
            periodoAnio = anioRequest.anio,
            nombreAño = anioRequest.nombreAnio,
            fechaInicio = anioRequest.inicio,
            fechaFin = anioRequest.fin,
        };

        db.Anios.Add(anio);
        await db.SaveChangesAsync();
        return $"{anio.periodoAnio} {anio.nombreAño}";
    }

    public async Task<List<anioResponse>> listaAnio()
    {
        return db.Anios.OrderBy(s => s.periodoAnio).Select(s => new anioResponse
        {
            anioPeriodo = s.periodoAnio
        }).ToList();
    }
}