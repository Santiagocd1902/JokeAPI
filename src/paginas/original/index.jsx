import React, { useEffect, useState } from "react";

function Original() {
  const [jokes, setJokes] = useState([]);
  const [votos, setVotos] = useState({});

  const fetchJokes = async () => {
    try {
      const resp = await fetch("https://v2.jokeapi.dev/joke/Any?type=single&amount=2");
      const data = await resp.json();
      setJokes(data.jokes || []);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  const votar = (id) => {
    setVotos((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <>
      <h1>😂 Joke Battle</h1>
      {jokes.length === 0 ? (
        <p>Cargando...</p>
      ) : (
        jokes.map((j, i) => (
          <div key={i} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
            <p>{j.joke}</p>
            <button onClick={() => votar(i)}>Votar</button>
            <p>Votos: {votos[i] || 0}</p>
          </div>
        ))
      )}
      <button onClick={fetchJokes}>Nueva batalla</button>
    </>
  );
}

export default Original;
