using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Calificacion")]
public class Calificacion
{
    [Key]
    public int idCalificacion { get; set; }
    [Column(TypeName = "decimal(5,2)")]
    public decimal nota { get; set; }
    public int idEvaluacion { get; set; }
    [ForeignKey(nameof(idEvaluacion))]
    public Evaluacion evaluacion { get; set; } = null!;
    public int idEstudiante { get; set; }
    [ForeignKey(nameof(idEstudiante))]
    public Estudiante estudiante { get; set; } = null!;
}
