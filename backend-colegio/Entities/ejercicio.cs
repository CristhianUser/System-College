using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Ejercicio")]
public class Ejercicio
{
    [Key]
    public int idEjercicio { get; set; }
    public string pregunta { get; set; } = string.Empty;
    public int idEvaluacion { get; set; }
    [ForeignKey(nameof(idEvaluacion))]
    public Evaluacion evaluacion { get; set; } = null!;
}
