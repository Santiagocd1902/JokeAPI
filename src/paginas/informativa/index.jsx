import React from "react";
import "./style.css";

function Informativa() {
  return (
    <div className="informativa">
      <section className="info-section">
        <h2>👨‍💻 Desarrollador</h2>
        <p>
          Aplicación creada por <strong>Santiago Castellanos</strong>, estudiante
          de Ingeniería de Software apasionado por el desarrollo web, las bases
          de datos y la visualización de datos.
        </p>
      </section>

      <section className="info-section">
        <h2>🧰 Tecnologías utilizadas</h2>
        <ul>
          <li>React.js + Vite</li>
          <li>HTML5 / CSS3</li>
          <li>JavaScript (Fetch API)</li>
          <li>API pública: JokeAPI</li>
        </ul>
      </section>

      <section className="info-section">
        <h2>🎯 Objetivo de la app</h2>
        <p>
          Proporcionar una experiencia ligera, divertida y educativa sobre el
          consumo de APIs en el desarrollo moderno. Además, permite practicar el
          manejo de peticiones, estados y componentes en React.
        </p>
      </section>

      <footer>
        <hr />
        <p className="creditos">
          © {new Date().getFullYear()} JokeAPI App – Desarrollado por Santiago
          Castellanos
        </p>
      </footer>
    </div>
  );
}

export default Informativa;

