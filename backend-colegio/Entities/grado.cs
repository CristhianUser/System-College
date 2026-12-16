using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore.Metadata.Internal;

namespace backend_colegio.Entidades;

[Table("Grado")]
public class Grado
{
    [Key]
    public int idGrado { get; set; }
    public string nombre { get; set; }
    public int idNivel { get; set; }
    [ForeignKey(nameof(idNivel))]
    public Nivel nivel { get; set; }
    public List<Seccion> listSecciones { get; set; } = new();
    public List<Curso> listCursos { get; set; } = new ();
}