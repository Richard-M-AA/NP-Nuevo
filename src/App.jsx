import React, { useState } from "react";
import { productosSimulados } from "./data/productos";

// IMPORTAMOS NUESTRAS PIEZAS
import Sidebar from "./components/sidebar";
import Mapa from "./components/mapa";

const RANCAGUA_CENTER = [-34.1701, -70.7406];

export default function App() {
  // 'entrada' controla lo que escribes. 'busquedaConfirmada' controla lo que se muestra.
  const [entrada, setEntrada] = useState("");
  const [busquedaConfirmada, setBusquedaConfirmada] = useState("");

  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [coordsSeleccionadas, setCoordsSeleccionadas] = useState(null);

  // Filtramos usando la búsqueda que ya recibió el "Enter"
  const productosFiltrados =
    busquedaConfirmada.trim() === ""
      ? []
      : productosSimulados.filter(
          (p) =>
            p.nombre.toLowerCase().includes(busquedaConfirmada.toLowerCase()) ||
            p.tienda.toLowerCase().includes(busquedaConfirmada.toLowerCase()),
        );

  // Función para detectar el Enter
  const manejarKeyPress = (e) => {
    if (e.key === "Enter") {
      setBusquedaConfirmada(entrada);
    }
  };

  const encontrarMiUbicacion = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setCoordsSeleccionadas([pos.coords.latitude, pos.coords.longitude]);
    });
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        fontFamily: "sans-serif",
      }}
    >
      <Sidebar
        busqueda={entrada}
        setBusqueda={setEntrada}
        totalResultados={productosFiltrados.length}
        alUbicacion={encontrarMiUbicacion}
        onKeyDown={manejarKeyPress} // Pasamos la función del Enter al Sidebar
      >
        {productosFiltrados.map((p) => (
          <div
            key={p.id}
            onClick={() => {
              setIdSeleccionado(p.id);
              setCoordsSeleccionadas(p.coordenadas);
            }}
            style={{
              padding: "15px",
              borderRadius: "15px",
              marginBottom: "10px",
              cursor: "pointer",
              backgroundColor: idSeleccionado === p.id ? "#eef2ff" : "#f8fafc",
              border:
                idSeleccionado === p.id
                  ? "2px solid #4f46e5"
                  : "1px solid #f1f5f9",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "14px" }}>
              {p.nombre}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "5px",
              }}
            >
              <span style={{ color: "#4f46e5", fontWeight: "bold" }}>
                {/* Si el precio es 0 (para servicios), mostramos un texto distinto */}
                {p.precio > 0
                  ? `$${p.precio.toLocaleString("es-CL")}`
                  : "Ver ubicación"}
              </span>
              <span style={{ fontSize: "11px", color: "#64748b" }}>
                {p.tienda}
              </span>
            </div>
          </div>
        ))}
      </Sidebar>

      <Mapa
        centro={RANCAGUA_CENTER}
        productos={productosFiltrados}
        coordsVuelo={coordsSeleccionadas}
      />
    </div>
  );
}
