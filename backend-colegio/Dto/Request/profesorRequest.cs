namespace backend_colegio.Dto.Request;

public class profesorRequest {
    public string documento { get; set; }
    public string nombres { get; set; }
    public string primerApellido { get; set; }
    public string segundoApellido { get; set; }
    public DateOnly fecha { get; set; }
    public string genero { get; set; }
}