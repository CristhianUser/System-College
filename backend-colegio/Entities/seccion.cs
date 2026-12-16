using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using backend_colegio.Entidades;

[Table("Seccion")]
public class Seccion
{
    [Key]
    public int idSeccion { get; set; }
    public string nombre { get; set; }
    public int idGrado { get; set; }
    [ForeignKey(nameof(idGrado))]
    public Grado grado { get; set; }
    public List<Matricula> matriculas = new();
}