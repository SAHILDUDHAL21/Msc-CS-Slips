import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="*" element={<h2>404 Error, Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function login(e) {
    e.preventDefault();

    if (username === "Admin" && password === "Pass123")
      console.log("Login Successful");
    else
      alert("Unauthorized Access");
  }

  return (
    <div>
      <h2>Login Form</h2>

      <form onSubmit={login}>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <br /><br />

        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;