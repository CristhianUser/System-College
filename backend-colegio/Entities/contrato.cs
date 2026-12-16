using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using backend_colegio.Entidades;

namespace backend_colegio.Entidades;

[Table("Contrato")]
public class Contrato
{
    [Key]
    public int idContrato { get; set; }
    public DateTime fechaContrato { get; set; }
    public int idProfesor { get; set; }
    [ForeignKey(nameof(idProfesor))]
    public Profesor profesor { get; set; }
    public int idAnio { get; set; }
    [ForeignKey(nameof(idAnio))]
    public Anio anio { get; set; }
}