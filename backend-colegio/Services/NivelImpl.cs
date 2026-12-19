using backend_colegio.DataContext;
using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;
using backend_colegio.Entidades;
using backend_colegio.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace backend_colegio.Services;

public class NivelService(ColegioDbContext db) : INivel
{
    public async Task<List<nivelResponse>> nivelLista()
    {
        return await db.Niveles.OrderBy(n => n.idNivel)
            .Select(n => new nivelResponse
            {
                nivelId = n.idNivel,
                nivel = n.nombre,
                gradosResponse = n.grados.OrderBy(g => g.nombre).Select(g => new gradoResponse
                {
                    grado = g.nombre,
                    seccionesResponses = g.listSecciones.OrderBy(s => s.nombre).Select(s => new seccionResponse
                    {
                        seccionId = s.idSeccion,
                        seccionNombre = s.nombre
                    }).ToList()
                }).ToList()
            }).ToListAsync();
    }

    public async Task<nivelResponse> findNivel(int idNivel) => await db.Niveles.Where(n => n.idNivel == idNivel).
                                                                Select(n => new nivelResponse
                                                                {
                                                                    nivelId = n.idNivel,
                                                                    nivel = n.nombre,
                                                                    gradosResponse = n.grados.OrderBy(g => g.nombre).Select(g => new gradoResponse
                                                                    {
                                                                        grado = g.nombre,
                                                                        seccionesResponses = g.listSecciones.OrderBy(s => s.nombre).Select(s => new seccionResponse
                                                                        {
                                                                            seccionId = s.idSeccion,
                                                                            seccionNombre = s.nombre
                                                                        }).ToList()
                                                                    }).ToList()
                                                                }).FirstOrDefaultAsync() ??
                                                                throw new KeyNotFoundException($"No existe el nivel con ese Id {idNivel}");

}