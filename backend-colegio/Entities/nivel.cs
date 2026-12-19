using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Nivel")]
public class Nivel
{
    [Key]
    public int idNivel { get; set; }
    public string nombre { get; set; }
    public List<Grado> grados { get; set; }
}