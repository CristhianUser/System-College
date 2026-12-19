namespace backend_colegio.Dto.Request;

public class matriculaRequest
{
    public DateTime fecha { get; set; }
    public int anio { get; set; }
    public estudianteRequest est { get; set; }
    public int seccion { get; set; }
}