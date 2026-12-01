
import React, { useState } from "react";

function App() {
  const [reactCount, setReactCount] = useState(0);

  // Traditional DOM Counter
  let traditionalCount = 0;

  const incrementTraditional = () => {
    traditionalCount++;

    document.getElementById("traditionalCount").innerText =
      traditionalCount;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Virtual DOM vs Traditional DOM</h1>

      {/* Traditional DOM */}
      <div>
        <h2>Traditional DOM</h2>

        <h3 id="traditionalCount">0</h3>

        <button onClick={incrementTraditional}>
          Increment
        </button>
      </div>

      <hr />

      {/* React Virtual DOM */}
      <div>
        <h2>React Virtual DOM</h2>

        <h3>{reactCount}</h3>

        <button onClick={() => setReactCount(reactCount + 1)}>
          Increment
        </button>
      </div>
    </div>
  );
}

export default App;
