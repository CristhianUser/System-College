using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Material")]
public class Material
{
    [Key]
    public int idMaterial { get; set; }
    public string contenido { get; set; } = string.Empty;
    public DateOnly fechaCreacion { get; set; }
    public int idClase { get; set; }
    [ForeignKey(nameof(idClase))]
    public Clase clase { get; set; } = null!;
}
