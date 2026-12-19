using backend_colegio.DataContext;
using backend_colegio.Dto.Request;
using backend_colegio.Dto.Response;
using backend_colegio.Entidades;
using backend_colegio.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace backend_colegio.Services;

public class MatriculaService(ColegioDbContext db) : IMatricula
{

    public async Task<matriculaResponse> matriculaAlumno(matriculaRequest mat)
    {
        var estudiante = mat.est;
        var rolDefault = await db.Roles.SingleAsync(r => r.nombreRol == "ESTUDIANTE");
        var usu = new Usuario
        {
            username = GenerarUsuario(mat),
            rol = rolDefault
        };

        usu.contraseña = new PasswordHasher<Usuario>().HashPassword(usu, estudiante.documento);

        var est = new Estudiante
        {
            nombres = estudiante.nombres,
            apellidoPaterno = estudiante.primerApellido,
            apellidoMaterno = estudiante.segundoApellido,
            documento = estudiante.documento,
            genero = estudiante.genero,
            fechaNacimiento = estudiante.fechaNacimiento,
            usuario = usu
        };

        var matricula = new Matricula
        {
            anio = await db.Anios.FirstAsync(a => a.periodoAnio == mat.anio),
            seccion = await db.Secciones.Include(s => s.grado)
                                        .ThenInclude(g => g.nivel)
                                        .FirstOrDefaultAsync(s => s.idSeccion == mat.seccion),
            estudiante = est,
            fechaMatricula = DateTime.Now,
        };

        db.Matriculas.Add(matricula);
        await db.SaveChangesAsync();

        var seccionResponse = $"{matricula.seccion.grado.nombre} {matricula.seccion.nombre} {matricula.seccion.grado.nivel.nombre}";
        var estudianteResponse = $"{est.nombres} {est.apellidoPaterno} {est.apellidoMaterno}";
        int anioResponse = matricula.anio.periodoAnio;

        return new matriculaResponse
        {
            fechaMatricula = matricula.fechaMatricula,
            estudiante = estudianteResponse,
            seccion = seccionResponse,
            anio = anioResponse
        };
    }

    public async Task<List<matriculaResponse>> matriculasLista(int? idAnio, int? idSeccion, int? idEstudiante)
    {
        var query = db.Matriculas.AsQueryable();
        if (idAnio is not null) query = query.Where(m => m.anio.periodoAnio == idAnio);
        if (idSeccion is not null) query = query.Where(m => m.seccion.idSeccion == idSeccion);
        if (idEstudiante is not null) query = query.Where(m => m.estudiante.idEstudiante == idEstudiante);

        return await query.Select(m => new matriculaResponse
        {
            fechaMatricula = m.fechaMatricula,
            estudiante = m.estudiante.nombres + " " + m.estudiante.apellidoPaterno + " " + m.estudiante.apellidoMaterno,
            seccion = m.seccion.grado.nombre + " " + m.seccion.nombre + " " + m.seccion.grado.nivel.nombre,
            anio = m.anio.periodoAnio,
        }).ToListAsync();
    }


    private static string GenerarUsuario(matriculaRequest mat)
    {
        var estudiante = mat.est;
        var prefijo = "EST-";
        return $"{prefijo}{estudiante.documento}";
    }

}