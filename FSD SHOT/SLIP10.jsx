
import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [sum, setSum] = useState(null);

  const calculateSum = (e) => {
    e.preventDefault();

    // Check blank input
    if (number.trim() === "") {
      setMessage("Please enter a number!");
      setSum(null);
      return;
    }

    // Validate number
    if (!/^-?\d+$/.test(number.trim())) {
      setMessage("Invalid number! Please enter a valid integer.");
      setSum(null);
      return;
    }

    // Calculate sum of digits
    const digitSum = number
      .replace("-", "")
      .split("")
      .reduce((total, digit) => total + Number(digit), 0);

    setSum(digitSum);
    setMessage("Valid number!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Number Validation & Digit Sum</h1>

      <form onSubmit={calculateSum}>
        <input
          type="text"
          placeholder="Enter a number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <button type="submit">Calculate</button>
      </form>

      <h3>{message}</h3>

      {sum !== null && <h3>Sum of Digits: {sum}</h3>}
    </div>
  );
}

export default App;
