import React, { useState } from "react";

function App() {
  const [status, setStatus] = useState("OFF");

  const toggleButton = () => {
    setStatus(status === "ON" ? "OFF" : "ON");
  };

  return (
    <div>
      <h2>Toggle Button</h2>

      <h3>Status: {status}</h3>

      <button onClick={toggleButton}>
        {status}
      </button>
    </div>
  );
}

export default App;