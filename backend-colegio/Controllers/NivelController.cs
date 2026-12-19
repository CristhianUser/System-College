using backend_colegio.Dto.Response;
using backend_colegio.Services;
using backend_colegio.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("/api/nivel")]
public class NivelController(INivel nivelService) : ControllerBase
{
    [HttpGet]
    public async Task<List<nivelResponse>> allNivel()
    {
        return await nivelService.nivelLista();
    }
}