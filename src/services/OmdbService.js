const API_KEY = "e34b88de"; 
const BASE_URL = "http://www.omdbapi.com/";

/**
 
 * @param {string} titulo 
 * @param {('t'|'s')} tipo 
 * @returns {Promise<object>} 
  */
export const OmdbService = {
  async buscarFilmes(titulo, tipo) {
    if (!titulo || !tipo) {
      throw new Error("Título e tipo de busca são obrigatórios.");
    }

    const url = `${BASE_URL}?apikey=${API_KEY}&${tipo}=${encodeURIComponent(
      titulo
    )}`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Erro de rede: ${response.status}`);
      }

      const dados = await response.json();

      if (dados.Response === "False") {
        throw new Error(dados.Error || "Filme não encontrado.");
      }

      return dados;
    } catch (error) {
      console.error("Erro ao buscar filme:", error);
      throw error;
    }
  },
};