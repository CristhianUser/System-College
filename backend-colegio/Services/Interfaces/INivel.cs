using backend_colegio.Dto.Response;

namespace backend_colegio.Services.Interfaces;

public interface INivel
{
    Task<List<nivelResponse>> nivelLista();
    Task<nivelResponse> findNivel(int idNivel);
}