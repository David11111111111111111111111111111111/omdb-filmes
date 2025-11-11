import React, { useState } from "react";
import { OmdbService } from "../services/OmdbService";

function FilmeBusca() {
  const [titulo, setTitulo] = useState("");
  const [tipoBusca, setTipoBusca] = useState("t"); 
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setCarregando(true);
    setResultado(null);
    setErro(null);

    try {
      const dados = await OmdbService.buscarFilmes(titulo, tipoBusca);
      setResultado(dados);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  };

  const renderResultado = () => {
    if (!resultado) return null;

    if (tipoBusca === "t") {
      // Exibe resultado de filme individual
      return (
        <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", backgroundColor: 'white', color: 'black' }}>
          <h3>{resultado.Title} ({resultado.Year})</h3>
          <p>Diretor: {resultado.Director}</p>
          <p>Gênero: {resultado.Genre}</p>
          {resultado.Poster !== "N/A" && (
              <img src={resultado.Poster} alt={`Poster de ${resultado.Title}`} style={{ maxWidth: '150px' }} />
          )}
        </div>
      );
    } else if (tipoBusca === "s" && resultado.Search) {
      // Exibe lista de filmes
      return (
        <div style={{ margin: "10px 0", backgroundColor: 'white', padding: '10px', color: 'black' }}>
          <h3>Resultados da Busca:</h3>
          <ul>
            {resultado.Search.map((filme) => (
              <li key={filme.imdbID}>
                {filme.Title} ({filme.Year})
              </li>
            ))}
          </ul>
        </div>
      );
    }
    return <p style={{ color: 'white' }}>Nenhum resultado para exibir.</p>;
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: 'white' }}>Consulta OMDB</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título do Filme"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <br />
        
        {/* Escolha do tipo de consulta (Botão de Rádio) */}
        <div style={{ margin: '10px 0', color: 'white' }}>
          <label>
            <input
              type="radio"
              value="t"
              checked={tipoBusca === "t"}
              onChange={() => setTipoBusca("t")}
            />
            Busca Individual
          </label>
          <label style={{ marginLeft: "20px" }}>
            <input
              type="radio"
              value="s"
              checked={tipoBusca === "s"}
              onChange={() => setTipoBusca("s")}
            />
            Busca por Lista
          </label>
        </div>
        
        <button type="submit" disabled={carregando} style={{ padding: '10px', backgroundColor: 'teal', color: 'white', border: 'none', cursor: 'pointer' }}>
          {carregando ? "Buscando..." : "Buscar Filme"}
        </button>
      </form>

      {/* Exibição de Erro e Resultado */}
      {erro && <p style={{ color: "red", backgroundColor: 'white', padding: '10px' }}>Erro: {erro}</p>}
      
      {renderResultado()}
    </div>
  );
}

export default FilmeBusca;