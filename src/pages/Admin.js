import React, { useState } from "react";
import monumentsData from "../data/monuments";

function Admin() {
  const [monuments, setMonuments] = useState(monumentsData);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const addMonument = () => {
    if (!name || !location) return;

    const newMonument = {
      id: monuments.length + 1,
      name,
      location,
      description: "New monument added by Admin",
      image: monuments[0].image,
    };

    setMonuments([...monuments, newMonument]);
    setName("");
    setLocation("");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>

      <h3>Add New Monument</h3>

      <input
        type="text"
        placeholder="Monument Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />

      <button onClick={addMonument}>Add</button>

      <h3 style={{ marginTop: "30px" }}>
        Total Monuments: {monuments.length}
      </h3>

      <ul>
        {monuments.map((m) => (
          <li key={m.id}>
            {m.name} - {m.location}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;