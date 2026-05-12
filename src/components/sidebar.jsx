import logoImg from "../assets/logo.png";
import React from "react";

export default function Sidebar({
  busqueda,
  setBusqueda,
  totalResultados,
  alUbicacion,
  onKeyDown, // La nueva prop que permite el "Enter"
  children,
}) {
  return (
    <div
      style={{
        width: "350px",
        backgroundColor: "white",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid #e2e8f0",
        zIndex: 10,
        overflowY: "auto",
      }}
    >
      {/* 1. LOGO Y NOMBRE */}
      <div
        style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}
      >
        <img
          src={logoImg} // <-- Cambia "/logo.png" por {logoImg}
          alt="Logo"
          style={{ width: "32px", height: "32px", marginRight: "10px" }}
        />
        <div>
          <h2 style={{ fontSize: "18px", margin: 0, color: "#4338ca" }}>
            Nearby Place
          </h2>
          <p
            style={{
              fontSize: "10px",
              margin: 0,
              color: "#94a3b8",
              textTransform: "uppercase",
            }}
          >
            Rancagua
          </p>
        </div>
      </div>

      {/* 2. INPUT DE BUSQUEDA */}
      <input
        type="text"
        placeholder="¿Qué producto buscas?"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        onKeyDown={onKeyDown} // <--- ESTO HACE QUE EL ENTER FUNCIONE
        style={{
          padding: "12px 15px",
          borderRadius: "10px",
          border: "1px solid #f1f5f9",
          backgroundColor: "#f8fafc",
          marginBottom: "15px",
          outline: "none",
          fontSize: "14px",
        }}
      />

      {/* 3. BOTÓN DE UBICACIÓN */}
      <button
        onClick={alUbicacion}
        style={{
          backgroundColor: "#eff6ff",
          color: "#2563eb",
          border: "none",
          padding: "10px",
          borderRadius: "10px",
          fontSize: "12px",
          fontWeight: "600",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "5px",
          marginBottom: "20px",
        }}
      >
        📍 Usar mi ubicación actual
      </button>

      {/* 4. RESULTADOS */}
      <div
        style={{
          fontSize: "11px",
          color: "#94a3b8",
          fontWeight: "bold",
          marginBottom: "15px",
          textTransform: "uppercase",
        }}
      >
        Resultados ({totalResultados})
      </div>

      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}
