using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;
using backend_colegio.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("/api/anio")]
public class AnioController(IAnio anioService) : ControllerBase
{
    [HttpPost]
    public Task<string> crearAnio(anioRequest anioRequest) => anioService.crearAnio(anioRequest);

    [HttpGet]
    public Task<List<anioResponse>> listaAnios() => anioService.listaAnio();

}
