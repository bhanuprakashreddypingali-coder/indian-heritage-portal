import React from "react";

function Guide() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Tour Guide Section</h1>

      <p>
        Tour guides provide insights and help users understand
        the cultural and historical significance of monuments.
      </p>

      <h3 style={{ marginTop: "30px" }}>Live Tour Highlights:</h3>

      <ul>
        <li>Explain architectural features</li>
        <li>Share historical background</li>
        <li>Answer user queries</li>
        <li>Conduct virtual walkthrough sessions</li>
      </ul>

      <div style={{ marginTop: "30px" }}>
        <h3>Sample Virtual Tour Video</h3>
        <iframe
          width="600"
          height="350"
          src="https://www.youtube.com/embed/49HTIoCccDY"
          title="Virtual Tour"
        ></iframe>
      </div>
    </div>
  );
}

export default Guide;