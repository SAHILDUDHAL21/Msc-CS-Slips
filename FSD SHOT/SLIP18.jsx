
import React from "react";

function App() {
  return (
    <div style={{
      textAlign: "center",
      margin: "50px auto",
      padding: "20px",
      width: "350px",
      border: "1px solid gray",
      borderRadius: "10px"
    }}>

      <h1>My Profile</h1>

      <img
        src="https://via.placeholder.com/150"
        alt="Profile"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%"
        }}
      />

      <h2>Sahil Dudhal</h2>

      <h3>Software Developer</h3>

      <p>
        I am a Computer Science student interested in
        software development and web technologies.
      </p>

      <h3>About Me</h3>

      <p>
        I have knowledge of Java, React, Flutter and
        database management. I enjoy learning new
        technologies and building applications.
      </p>

    </div>
  );
}

export default App;
