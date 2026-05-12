import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// El mapa necesita saber dónde centrarse y qué productos mostrar
export default function Mapa({ centro, productos, coordsVuelo }) {
  // 1. Herramienta interna para el movimiento suave
  function ControladorMapa({ coords }) {
    const map = useMap();
    if (coords) map.flyTo(coords, 16, { duration: 1.5 });
    return null;
  }

  // 2. Generador de iconos de precio
  const crearIconoPrecio = (precio, tienda) => {
    return L.divIcon({
      className: "price-marker",
      html: `
        <div class="marker-content">
          <span class="price-val">$${precio.toLocaleString("es-CL")}</span>
          <span class="store-name">${tienda}</span>
        </div>
      `,
      iconSize: [80, 30],
      iconAnchor: [40, 15],
    });
  };

  return (
    <div style={{ flex: 1 }}>
      <MapContainer
        center={centro}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Usamos el controlador interno */}
        <ControladorMapa coords={coordsVuelo} />

        {productos.map((p) => (
          <Marker
            key={p.id}
            position={p.coordenadas}
            icon={crearIconoPrecio(p.precio, p.tienda)}
          >
            <Popup>
              <strong>{p.nombre}</strong>
              <br />
              {p.tienda}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
