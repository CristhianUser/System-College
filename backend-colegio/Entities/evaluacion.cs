using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Evaluacion")]
public class Evaluacion
{
    [Key]
    public int idEvaluacion { get; set; }
    public string nombre { get; set; } = string.Empty;
    public string descripcion { get; set; } = string.Empty;
    public DateTime fecha { get; set; }
    public int idClase { get; set; }
    [ForeignKey(nameof(idClase))]
    public Clase clase { get; set; } = null!;
    public List<Ejercicio> ejercicios { get; set; } = new();
    public List<Calificacion> calificaciones { get; set; } = new();
}
