using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;
using backend_colegio.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace backend_colegio.Controllers;

[ApiController]
[Route("api/matricula")]
public class MatriculaController(IMatricula matriculaService) : ControllerBase
{
    [HttpPost]
    public async Task<matriculaResponse> matricularAlumno(matriculaRequest matriculaRequest)
    {
        return await matriculaService.matriculaAlumno(matriculaRequest);
    }
}