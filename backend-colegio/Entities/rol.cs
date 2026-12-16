using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Rol")]
public class Rol
{
    [Key]
    public int idRol { get; set; }
    public string nombreRol { get; set; }
}