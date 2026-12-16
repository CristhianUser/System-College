using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using backend_colegio.Entidades;

namespace backend_colegio.Entidades;

[Table("Matricula")]
public class Matricula
{
    [Key]
    public int idMatricula { get; set; }
    public DateTime fechaMatricula { get; set; }
    public int idAnio { get; set; }
    [ForeignKey(nameof(idAnio))]
    public Anio anio { get; set; }
    public int idEstudiante { get; set; }
    [ForeignKey(nameof(idEstudiante))]
    public Estudiante estudiante { get; set; }
    public int idSeccion { get; set; }
    [ForeignKey(nameof(idSeccion))]
    public Seccion seccion { get; set; }
}