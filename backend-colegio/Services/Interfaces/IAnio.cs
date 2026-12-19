using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;

namespace backend_colegio.Services.Interfaces;

public interface IAnio
{
    Task<List<anioResponse>> listaAnio();
    Task<string> crearAnio(anioRequest anioRequest);
}