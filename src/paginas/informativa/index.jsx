import React from "react";
import "./style.css";

function Informativa() {
  return (
    <div className="informativa">
        <h1>📖 Descripción general</h1>
      <p>
        <strong>JokeAPI App</strong> es una aplicación que muestra chistes de forma dinámica
        obtenidos desde una API externa. Su propósito es demostrar cómo una
        aplicación React puede comunicarse con servicios web (APIs REST) y
        actualizar la interfaz en tiempo real.
      </p>

      <p>
        Esta aplicación no solo busca entretener, sino también servir como
        ejemplo educativo sobre el consumo de APIs, manejo de estados, hooks y
        componentes en React.
      </p>
      <section className="info-section">
        <h2>👨‍💻 Desarrollador</h2>
        <p>
          Aplicación creada por <strong>Santiago Castellanos</strong>, estudiante
          de Ingeniería de Software apasionado por el desarrollo web, las bases
          de datos y la visualización de datos.
        </p>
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

