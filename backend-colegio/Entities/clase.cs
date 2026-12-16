using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Clase")]
public class Clase
{
    [Key]
    public int idClase { get; set; }
    public string titulo { get; set; } = string.Empty;
    public string? descripcion { get; set; }
    public int orden { get; set; }
    public DateTime fecha { get; set; }
    public int idAsignacion { get; set; }
    [ForeignKey(nameof(idAsignacion))]
    public Asignacion asignacion { get; set; } = null!;
    public List<Material> materiales { get; set; } = new();
    public List<Evaluacion> evaluaciones { get; set; } = new();
}
