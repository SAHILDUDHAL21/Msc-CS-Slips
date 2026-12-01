
import React, { useState } from "react";

// Counter Component
function Counter({ initialNumber }) {
  const [count, setCount] = useState(initialNumber);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Counter initialNumber={0} />
    </div>
  );
}

export default App;
