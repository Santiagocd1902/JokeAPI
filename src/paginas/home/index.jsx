import React, { useEffect, useState } from "react";

function Home() {
  const [jokes, setJokes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);

  // Función para obtener los chistes
  const fetchJokes = async () => {
    setCargando(true);
    try {
      const resp = await fetch("https://v2.jokeapi.dev/joke/Any?type=single&amount=10");
      if (!resp.ok) throw new Error("Error al cargar los chistes");
      const data = await resp.json();
      setJokes(data.jokes || []); // 'jokes' es el array de resultados
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  // Filtrar chistes por texto
  const jokesFiltrados = jokes.filter((joke) =>
    joke.joke.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <div>
        <h1>🃏 JokeAPI App</h1>
        <button onClick={fetchJokes}>Recargar chistes</button>
      </div>

      <div>
        <input
          type="text"
          placeholder="Buscar chiste..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="lugar" style={{ marginTop: "20px" }}>
        {cargando ? (
          <p>Cargando...</p>
        ) : jokesFiltrados.length > 0 ? (
          jokesFiltrados.map((joke, index) => (
            <p key={index} style={{ borderBottom: "1px solid gray", padding: "10px" }}>
              {joke.joke}
            </p>
          ))
        ) : (
          <p>No se encontraron chistes.</p>
        )}
      </div>
    </>
  );
}

export default Home;
