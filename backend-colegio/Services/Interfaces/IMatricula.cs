using backend_colegio.Dto.Request;

namespace backend_colegio.Services.Interfaces;

public interface IMatricula {
    Task<string> matriculaAlumno(matriculaRequest mat);
}