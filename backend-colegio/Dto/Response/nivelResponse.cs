namespace backend_colegio.Dto.Response;

public class nivelResponse
{
    public int nivelId { get; set; }
    public string nivel { get; set; }
    public List<gradoResponse> gradosResponse { get; set; }
}