import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import "./favoritos.css";

function Favoritos() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    const minhaLista = localStorage.getItem("@rdflix");
    setFilmes(JSON.parse(minhaLista) || []);
  }, []);

  function excluirFilme(id) {
    let filtroFilmes = filmes.filter((f) => {
      return f.id !== id;
    });

    setFilmes(filtroFilmes);
    localStorage.setItem("@rdflix", JSON.stringify(filtroFilmes));
    toast.success("Filme removido!");
  }

  return (
    <div className="meus-filmes">
      <h1>Meus Filmes</h1>

      {filmes.length === 0 && (
        <span>Você não possui nenhum filme salvo :(</span>
      )}

      <ul>
        {filmes.map((f) => {
          return (
            <li key={f.id}>
              <span>{f.title}</span>
              <div>
                <Link to={`/filme/${f.id}`}>Ver detalhes</Link>
                <button onClick={() => excluirFilme(f.id)}>Excluir</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default Favoritos;
