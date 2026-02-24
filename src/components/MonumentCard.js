import React from "react";
import { useNavigate } from "react-router-dom";

function MonumentCard({ monument }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/monument/${monument.id}`)}
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        margin: "15px",
        width: "300px",
        backgroundColor: "white",
        boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
        cursor: "pointer"
      }}
    >
      <img
        src={monument.image}
        alt={monument.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />

      <h3>{monument.name}</h3>
      <p><b>Location:</b> {monument.location}</p>
      <p>{monument.description}</p>
    </div>
  );
}

export default MonumentCard;