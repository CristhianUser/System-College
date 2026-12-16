using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backend_colegio.Entidades;

[Table("Estudiante")]
public class Estudiante
{
    [Key]
    public int idEstudiante { get; set; }
    public int idUsuario { get; set; }
    [ForeignKey(nameof(idUsuario))]
    public Usuario usuario { get; set; }
    public string? documento { get; set; }
    public string? nombres { get; set; }
    public string? apellidoPaterno { get; set; }
    public string? apellidoMaterno { get; set; }
    public DateOnly fechaNacimiento { get; set; }
    public string? genero { get; set; }
}