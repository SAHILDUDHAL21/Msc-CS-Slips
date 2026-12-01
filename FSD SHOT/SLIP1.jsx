import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // onInput event
  const handleInput = (e) => {
    console.log("onInput:", e.target.value);
  };

  // onChange event
  const handleChange = (e) => {
    console.log("onChange:", e.target.value);
    setEmail(e.target.value);
  };

  // onSubmit event
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div>
      <h2>User Login Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Username:</label>
        <input
          type="text"
          value={username}
          onInput={handleInput}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={handleChange}
        />

        <br /><br />

        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;