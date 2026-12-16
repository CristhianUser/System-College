using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Asignacion")]
public class Asignacion
{
    [Key]
    public int idAsignacion { get; set; }
    public int idAnio { get; set; }
    [ForeignKey(nameof(idAnio))]
    public Anio anio { get; set; } = null!;
    public int idCurso { get; set; }
    [ForeignKey(nameof(idCurso))]
    public Curso curso { get; set; } = null!;
    public int idSeccion { get; set; }
    [ForeignKey(nameof(idSeccion))]
    public Seccion seccion { get; set; } = null!;
    public int idProfesor { get; set; }
    [ForeignKey(nameof(idProfesor))]
    public Profesor profesor { get; set; } = null!;
    public List<Clase> clases { get; set; } = new();
}
