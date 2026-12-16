using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Usuario")]
public class Usuario
{
    [Key]
    public int idUsuario { get; set; }
    [MaxLength(50)]
    public string? username { get; set; }
    [MaxLength(150)]
    public string? contraseña { get; set; }
    public int idRol { get; set; }
    [ForeignKey(nameof(idRol))]
    public Rol rol { get; set; } = null!;
    public Estudiante? estudiante { get; set; }
    public Profesor? profesor { get; set; }
}