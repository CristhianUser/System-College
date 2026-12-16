using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using backend_colegio.Entidades;

namespace backend_colegio.Entidades;

[Table("Curso")]
public class Curso
{
    [Key]
    public int idCurso { get; set; }
    public string nombre { get; set; }
    public int idGrado { get; set; }
    [ForeignKey(nameof(idGrado))]
    public Grado grado { get; set; }
}