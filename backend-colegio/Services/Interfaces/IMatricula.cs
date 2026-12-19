using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;

namespace backend_colegio.Services.Interfaces;

public interface IMatricula
{
    Task<matriculaResponse> matriculaAlumno(matriculaRequest mat);
    Task<List<matriculaResponse>> matriculasLista(int? idAnio, int? idSeccion, int? idEstudiante);
}