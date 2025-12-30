import React, { useState, useEffect } from "react";
import "./App.css";
import { Amplify } from "aws-amplify";
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

// --- CONFIGURACIÓN DE COGNITO ---
Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: "us-east-1_GK657GHyV",
      userPoolClientId: "73qgvl41bi5ngfdhrj2om2u5vb",
    },
  },
});

// URL DE API GATEWAY
const API_URL =
  "https://32jh1u7rf8.execute-api.us-east-1.amazonaws.com/prod/items";

function App() {
  const [mensaje, setMensaje] = useState("");
  const [items, setItems] = useState([]);

  // Cargar datos
  const cargarDatos = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setItems(Array.isArray(data) ? data.reverse() : []);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  // Enviar datos
  const enviarDato = async (e, user) => {
    e.preventDefault();
    if (!mensaje) return;

    // Obtenemos el email del usuario logueado
    const usuarioEmail = user?.signInDetails?.loginId || "Anonimo";

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mensaje: mensaje,
        fecha: new Date().toLocaleString(),
        usuario: usuarioEmail, // ¡Guardamos el autor!
      }),
    });
    setMensaje("");
    cargarDatos();
  };

  return (
    // El componente Authenticator envuelve todo. Si no estás logueado, muestra el Login.
    <Authenticator>
      {({ signOut, user }) => (
        <div
          className="App"
          style={{
            padding: "20px",
            fontFamily: "Arial",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {/* Cabecera con Botón de Salir */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #ccc",
              paddingBottom: "10px",
              marginBottom: "20px",
            }}
          >
            <h2>🔐 Portafolio Seguro</h2>
            <div>
              <span style={{ marginRight: "10px", fontSize: "0.9em" }}>
                Hola, {user?.signInDetails?.loginId}
              </span>
              <button
                onClick={signOut}
                style={{
                  padding: "5px 10px",
                  background: "#ff4444",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Salir
              </button>
            </div>
          </div>

          {/* Formulario */}
          <div
            style={{
              background: "#f8f9fa",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h4>📝 Nueva Nota</h4>
            <form
              onSubmit={(e) => enviarDato(e, user)}
              style={{ display: "flex", gap: "10px" }}
            >
              <input
                type="text"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Escribe algo para la base de datos..."
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "4px",
                  border: "1px solid #ddd",
                }}
              />
              <button
                type="submit"
                style={{
                  padding: "10px 20px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Guardar
              </button>
            </form>
          </div>

          {/* Lista */}
          <div style={{ marginTop: "30px" }}>
            <h3>Historial en DynamoDB:</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {items.map((item, index) => (
                <li
                  key={index}
                  style={{ borderBottom: "1px solid #eee", padding: "15px 0" }}
                >
                  <div style={{ fontSize: "1.1em", fontWeight: "bold" }}>
                    {item.mensaje}
                  </div>
                  <div
                    style={{
                      color: "#666",
                      fontSize: "0.85em",
                      marginTop: "5px",
                    }}
                  >
                    👤 {item.usuario || "Anónimo"} | 📅 {item.fecha}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
