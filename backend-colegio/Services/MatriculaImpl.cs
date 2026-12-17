using backend_colegio.DataContext;
using backend_colegio.Dto.Request;
using backend_colegio.Entidades;
using backend_colegio.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
namespace backend_colegio.Services;

public class MatriculaService(ColegioDbContext db) : IMatricula{
    
    public async Task<string> matriculaAlumno(matriculaRequest mat){
        
        var rol = await db.rol.SingleAsync(r => r.nombreRol == "ESTUDIANTE" );
        var usu = new Usuario{
            username = GenerarUsuario(mat),
            rol = 
        }

    }

    private static string GenerarUsuario(matriculaRequest mat){
        var estudiante = mat.est;
        var prefijo = "EST";
        return $"{alumno}{estudiante.documento}{estudiante.fechaNacimiento.Year}";
    }

}