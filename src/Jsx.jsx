import React, { useState } from "react";
import jupiter from "./assets/jupiter-6595135_1280.jpg"
import mars from "./assets/solar-system-4879810_1280.jpg"

export default function Jsx() {
  const agencyName = "Stellar Voyagers";
  const currentDate = new Date().toLocaleDateString();
  const [isSaleActive, setIsSaleActive] = useState(true)

  const planets = [
    { id: 1, name: "Mars", type: "Rocky", price: 2500, inhabited: false, img: mars },
    { id: 2, name: "Jupiter", type: "Gas", price: 8000, inhabited: false, img: jupiter },
    { id: 3, name: "Earth", type: "Rocky", price: 100, inhabited: true, img: "./earth-2113656_1280.jpg" },
    { id: 4, name: "Saturn", type: "Gas", price: 4500, inhabited: false, img: "saturn-67671_1280.jpg" }
  ];

  
  const dis = () => {
    console.log(isSaleActive)
    setIsSaleActive((prev) => !prev)
    console.log(isSaleActive)
  }
  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px", backgroundColor: "#1a1a1a", color: "white" }}>

      {isSaleActive && (
        <h1 style={{ color: "#ff4757", textAlign: "center", textTransform: "uppercase" }}>
          Buy Now
        </h1>
      )}

      <button onClick={dis}>{isSaleActive ? "disactivate": "activate"}</button>
      <header>
        <h2>Welcome to {agencyName}</h2>
        <p>Today's Date: {currentDate}</p>
      </header>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {planets.map((planet) => (
          <div
            key={planet.id}
            style={{
              border: "1px solid #555",
              borderRadius: "12px",
              padding: "15px",
              width: "200px",
              backgroundColor: planet.type === "Gas" ? "#2c3e50" : "#a0522d"
            }}
          >
            <img src={planet.img} alt={planet.name} style={{ width: "100%", borderRadius: "8px" }} />
            <h3>{planet.name}</h3>
            <p>Type: {planet.type}</p>

            <p>
              Inhabited: {planet.inhabited ? "Yes" : "No"}
            </p>

            <p>Price: {planet.price > 0 ? `${planet.price} Credits` : "FREE!"}</p>

            {planet.price < 5000 && (
              <button style={{
                backgroundColor: "#2ed573",
                border: "none",
                padding: "10px",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold"
              }}>
                Book Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}