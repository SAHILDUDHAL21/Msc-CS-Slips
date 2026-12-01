
import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useParams,
  Navigate
} from "react-router-dom";

// Mock users
const users = [
  { id: 1, name: "Sahil", email: "sahil@gmail.com" },
  { id: 2, name: "Rahul", email: "rahul@gmail.com" },
  { id: 3, name: "Amit", email: "amit@gmail.com" }
];

// Login Component
function Login() {
  const navigate = useNavigate();

  const handleLogin = (id) => {
    navigate(`/user/${id}`);
  };

  return (
    <div>
      <h1>Login Page</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <button onClick={() => handleLogin(user.id)}>
            Login
          </button>
        </div>
      ))}
    </div>
  );
}

// User Details Component
function User() {
  const { id } = useParams();

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <h2>User Not Found</h2>;
  }

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <h2>User Details</h2>

      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/user/:id" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
