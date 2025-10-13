import React from "react";
import "./style.css";

function Detalles() {
  return (
    <div className="detalles">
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

      <p>
        El proyecto fue desarrollado con enfoque moderno utilizando{" "}
        <b>Vite + React</b> y está optimizado para funcionar tanto en versión
        web como móvil.
      </p>

      <div className="detalles-extra">
        <h3>🌍 Funcionalidades principales:</h3>
        <ul>
          <li>Visualizar chistes aleatorios desde la JokeAPI</li>
          <li>Filtrar chistes por texto o categoría</li>
          <li>Interfaz adaptable a diferentes dispositivos</li>
          <li>Diseño oscuro moderno con estilo profesional</li>
        </ul>
      </div>
    </div>
  );
}

export default Detalles;
