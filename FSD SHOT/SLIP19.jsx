
import React from "react";

function App() {
  const movies = [
    "3 Idiots",
    "Dangal",
    "Chhichhore",
    "KGF",
    "RRR",
    "Pushpa",
    "Drishyam",
    "Jawan",
    "Interstellar",
    "Avengers: Endgame"
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My Favorite Movies</h1>

      <ul style={{ display: "inline-block", textAlign: "left" }}>
        {movies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
