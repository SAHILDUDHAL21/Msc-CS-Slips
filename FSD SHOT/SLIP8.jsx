
import React, { useState } from "react";

function App() {
  const [isOn, setIsOn] = useState(false);

  const toggleButton = () => {
    setIsOn(!isOn);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Toggle Button</h1>

      <button
        onClick={toggleButton}
        style={{
          backgroundColor: isOn ? "green" : "red",
          color: "white",
          padding: "12px 30px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "18px"
        }}
      >
        {isOn ? "ON" : "OFF"}
      </button>
    </div>
  );
}

export default App;
