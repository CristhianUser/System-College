using backend_colegio.Entidades;
using Microsoft.EntityFrameworkCore;

namespace backend_colegio.DataContext;

public class ColegioDbContext : DbContext
{
    public ColegioDbContext(DbContextOptions<ColegioDbContext> options) : base(options) { }

    public DbSet<Rol> Roles { get; set; }
    public DbSet<Usuario> Usuarios { get; set; }
    public DbSet<Estudiante> Estudiantes { get; set; }
    public DbSet<Profesor> Profesores { get; set; }
    public DbSet<Contrato> Contratos { get; set; }
    public DbSet<Anio> Anios { get; set; }
    public DbSet<Nivel> Niveles { get; set; }
    public DbSet<Grado> Grados { get; set; }
    public DbSet<Seccion> Secciones { get; set; }
    public DbSet<Curso> Cursos { get; set; }
    public DbSet<Matricula> Matriculas { get; set; }
    public DbSet<Asignacion> Asignaciones { get; set; }
    public DbSet<Clase> Clases { get; set; }
    public DbSet<Material> Materiales { get; set; }
    public DbSet<Evaluacion> Evaluaciones { get; set; }
    public DbSet<Ejercicio> Ejercicios { get; set; }
    public DbSet<Calificacion> Calificaciones { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Una matrícula por año y una nota por evaluación
        modelBuilder.Entity<Matricula>().HasIndex(m => new { m.idEstudiante, m.idAnio }).IsUnique();
        modelBuilder.Entity<Calificacion>().HasIndex(c => new { c.idEvaluacion, c.idEstudiante }).IsUnique();
        modelBuilder.Entity<Usuario>().HasIndex(u => u.username).IsUnique();
        modelBuilder.Entity<Asignacion>().HasIndex(a => new { a.idCurso, a.idSeccion, a.idAnio }).IsUnique();

        // Evita que borrar un profesor elimine sus clases y notas
        foreach (var fk in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
            fk.DeleteBehavior = DeleteBehavior.Restrict;
    }

}