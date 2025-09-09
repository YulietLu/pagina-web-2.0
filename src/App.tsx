import { useState } from "react";
import "./index.css";

function App() {
  const [pantalla, setPantalla] = useState("inicio");
  const [subseccion, setSubseccion] = useState("misiones");
  const [password, setPassword] = useState("");
  const [acceso, setAcceso] = useState(false);

  const handleLogin = () => {
    if (password.toLowerCase() === "hora de hacer pastel") {
      setAcceso(true);
      setPantalla("inicio");
    } else {
      alert("Contraseña incorrecta");
    }
  };

  if (!acceso) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2>🔒 Acceso Restringido</h2>
          <input
            type="password"
            placeholder="Ingrese contraseña..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Entrar</button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`app-container ${
        pantalla === "sala" ? "sala-fondo" : "papel-fondo"
      }`}
    >
      <h1 className="titulo">BIENVENIDO A LA AGENCIA</h1>

      {/* Botones de navegación */}
      <div className="menu">
        <button onClick={() => setPantalla("archivos")}>Archivos</button>
        <button onClick={() => setPantalla("agentes")}>Archivos Agentes</button>
        <button onClick={() => setPantalla("armeria")}>Armería</button>
        <button onClick={() => setPantalla("sala")}>Sala de Encriptación</button>
      </div>

      {/* Contenido según pantalla */}
      <div className="contenido">
        {pantalla === "inicio" && (
          <p>📜 Selecciona una sección para continuar...</p>
        )}

        {pantalla === "archivos" && (
          <div>
            <h2>📂 Archivos</h2>
            <div className="submenu">
              <button onClick={() => setSubseccion("misiones")}>Misiones</button>
              <button onClick={() => setSubseccion("noticias")}>
                Noticias Antiguas
              </button>
            </div>
            {subseccion === "misiones" && (
              <ul>
                <li>[1989] Operación Pastel Roto (incompleta)</li>
                <li>[2001] Archivo Dulcera</li>
                <li>[2025] En curso: Vigilancia en Villa Dulcera</li>
              </ul>
            )}
            {subseccion === "noticias" && (
              <ul>
                <li>[1990] Noticias eliminadas sobre la Hogaza.</li>
                <li>[2005] Reportes clasificados, acceso denegado.</li>
              </ul>
            )}
            <button className="volver" onClick={() => setPantalla("inicio")}>
              ⬅ Volver al Inicio
            </button>
          </div>
        )}

        {pantalla === "agentes" && (
          <div>
            <h2>🕵️ Archivos Agentes</h2>
            <p>Listado clasificado de agentes veteranos...</p>
            <button className="volver" onClick={() => setPantalla("inicio")}>
              ⬅ Volver al Inicio
            </button>
          </div>
        )}

        {pantalla === "armeria" && (
          <div>
            <h2>🔫 Armería</h2>
            <p>Inventario de armas pasteleras...</p>
            <button className="volver" onClick={() => setPantalla("inicio")}>
              ⬅ Volver al Inicio
            </button>
          </div>
        )}

        {pantalla === "sala" && (
          <div className="terminal">
            <h2>📟 Sala de Encriptación</h2>
            <p>Accediendo a códigos secretos...</p>
            <p>&gt; Ingrese comando: █</p>
            <button className="volver" onClick={() => setPantalla("inicio")}>
              ⬅ Volver al Inicio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
