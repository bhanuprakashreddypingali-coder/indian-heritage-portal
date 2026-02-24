import React, { useState } from "react";
import "./Dashboard.css";

function Creator() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [createdList, setCreatedList] = useState([]);

  const handleCreate = () => {
    if (!name || !location || !image || !description) {
      alert("Fill all fields");
      return;
    }

    const newMonument = {
      id: Date.now(),
      name,
      location,
      image,
      description,
    };

    setCreatedList([...createdList, newMonument]);

    setName("");
    setLocation("");
    setImage("");
    setDescription("");
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Creator Panel</h1>

      {/* Form Section */}
      <div className="dashboard-card">
  <h3 style={{ marginBottom: "25px", fontWeight: 500 }}>
    Create New Monument
  </h3>

  <div className="form-row">
    <input
      type="text"
      placeholder="Monument Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="form-input"
    />

    <input
      type="text"
      placeholder="Location"
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      className="form-input"
    />
  </div>

  <div className="form-row">
    <input
      type="text"
      placeholder="Image URL"
      value={image}
      onChange={(e) => setImage(e.target.value)}
      className="form-input"
    />
  </div>

  <div className="form-row">
    <textarea
      placeholder="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      className="form-textarea"
    />
  </div>

  <button className="primary-btn" onClick={handleCreate}>
    Create Monument
  </button>
</div>
      {/* Created List */}
      <div className="card-grid">
        {createdList.map((item) => (
          <div key={item.id} className="monument-card">
            <img src={item.image} alt={item.name} className="monument-image" />
            <div className="monument-content">
              <h3 className="monument-title">{item.name}</h3>
              <p className="monument-location">{item.location}</p>
              <p className="monument-description">
                {item.description.slice(0, 80)}...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Creator;