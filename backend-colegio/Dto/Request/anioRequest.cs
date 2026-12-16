namespace backend_colegio.Dto.Request;

public class anioRequest{
    public int anio { get; set; }
    public string nombreAnio { get; set; }
    public DateOnly inicio { get; set; }
    public DateOnly fin { get; set; }
}