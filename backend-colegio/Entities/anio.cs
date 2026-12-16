using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Anio")]
public class Anio
{
    [Key]
    public int idAnio { get; set; }
    public int periodoAnio { get; set; }
    public string nombreAño { get; set; }
    public DateOnly fechaInicio { get; set; }
    public DateOnly fechaFin { get; set; }
}