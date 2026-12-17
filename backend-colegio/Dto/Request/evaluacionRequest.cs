namespace backend_colegio.Dto.Request;

public class evaluacionRequest{
    public string nombre { get; set; }
    public string descripcion { get; set; }
    public DateTime fecha { get; set; }
    public int clase { get; set; }
}