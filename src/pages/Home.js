import React, { useState } from "react";
import "./Dashboard.css";
import monuments from "../data/monuments";
import MonumentCard from "../components/MonumentCard";

function Home() {
  const [search, setSearch] = useState("");

  const filteredMonuments = monuments.filter((monument) =>
    monument.name.toLowerCase().includes(search.toLowerCase())
  );

 return (
  <div className="home-container">
    <h2 className="home-title">
      Explore Indian Culture & Heritage
    </h2>

    {/* Search Bar */}
    <div className="search-section">
      <input
        type="text"
        placeholder="Search monument..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
    </div>

    {/* Grid Layout */}
    <div className="card-grid">
      {filteredMonuments.map((monument) => (
        <MonumentCard key={monument.id} monument={monument} />
      ))}
    </div>
  </div>
);
}

export default Home;