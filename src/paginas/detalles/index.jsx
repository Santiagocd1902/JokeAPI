import React, { useEffect, useState } from "react";
import "./style.css";

function Detalles() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const resp = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
      const data = await resp.json();
      setJoke(data.joke);
    } catch (error) {
      console.error("Error al obtener el chiste:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="detalles">


      <div className="card">
        <h2>😂 Chiste del día</h2>
        {loading ? <p>Cargando...</p> : <p className="texto-chiste">{joke}</p>}
        <button onClick={fetchJoke}>Nuevo chiste</button>
      </div>
    </div>
  );
}

export default Detalles;
