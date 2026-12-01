
import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const uppercase = () => {
    setResult(input.toUpperCase());
  };

  const lowercase = () => {
    setResult(input.toLowerCase());
  };

  const length = () => {
    setResult(input.length);
  };

  const reverse = () => {
    setResult(input.split("").reverse().join(""));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>String Operations</h1>

      <input
        type="text"
        placeholder="Enter a string"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={uppercase}>Uppercase</button>
      <button onClick={lowercase}>Lowercase</button>
      <button onClick={length}>Length</button>
      <button onClick={reverse}>Reverse</button>

      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;
