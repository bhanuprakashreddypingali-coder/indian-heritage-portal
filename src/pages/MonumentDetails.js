import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import monuments from "../data/monuments";
import "./Dashboard.css";

function MonumentDetails() {
  const { id } = useParams();
  const monument = monuments.find((m) => m.id === parseInt(id));

  // ------------------ COMMENTS STATE ------------------
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  // ------------------ QUESTIONS STATE ------------------
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState([]);

  // Load comments
  useEffect(() => {
    const savedComments = localStorage.getItem(`comments_${id}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    }
  }, [id]);

  // Load questions
  useEffect(() => {
    const savedQ = localStorage.getItem("questions");
    if (savedQ) {
      setQuestions(JSON.parse(savedQ));
    }
  }, []);

  const handleAddComment = () => {
    if (!comment.trim()) return;

    const updatedComments = [...comments, comment];
    setComments(updatedComments);
    localStorage.setItem(`comments_${id}`, JSON.stringify(updatedComments));
    setComment("");
  };

  const handleAskQuestion = () => {
    if (!question.trim()) return;

    const newQuestion = {
      id: Date.now(),
      monumentId: id,
      text: question,
      answer: ""
    };

    const updatedQ = [...questions, newQuestion];
    setQuestions(updatedQ);
    localStorage.setItem("questions", JSON.stringify(updatedQ));
    setQuestion("");
  };

  if (!monument) return <h2>Monument not found</h2>;

  return (
    <div className="page-container">
      <h1 className="page-title">{monument.name}</h1>

      <img
        src={monument.image}
        alt={monument.name}
       className="details-image"
      />

     <div className="dashboard-card" style={{ marginTop: "30px" }}>
  <h3 style={{ marginBottom: "15px" }}>Overview</h3>
  <p>{monument.description}</p>

  <h3 style={{ marginTop: "25px", marginBottom: "10px" }}>History</h3>
  <p>{monument.history}</p>

  <h3 style={{ marginTop: "25px", marginBottom: "10px" }}>Architecture</h3>
  <p>{monument.architecture}</p>

  <h3 style={{ marginTop: "25px", marginBottom: "10px" }}>Best Time to Visit</h3>
  <p>{monument.bestTime}</p>

  <h3 style={{ marginTop: "25px", marginBottom: "10px" }}>Interesting Facts</h3>
  <p>{monument.facts}</p>
</div>

      {/* ---------------- COMMENTS SECTION ---------------- */}
      <div className="dashboard-card" style={{ marginTop: "40px" }}>
        <h3 style={{ marginBottom: "20px" }}>Comments</h3>

        <div className="form-row">
          <input
            type="text"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="form-input"
          />
          <button className="primary-btn" onClick={handleAddComment}>
            Post
          </button>
        </div>

        {comments.map((c, index) => (
          <p key={index} style={{ marginBottom: "10px" }}>
            • {c}
          </p>
        ))}
      </div>

      {/* ---------------- Q&A SECTION ---------------- */}
      <div className="dashboard-card" style={{ marginTop: "40px" }}>
        <h3 style={{ marginBottom: "20px" }}>Ask a Question</h3>

        <div className="form-row">
          <input
            type="text"
            placeholder="Ask about this monument..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="form-input"
          />
          <button className="primary-btn" onClick={handleAskQuestion}>
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}

export default MonumentDetails;