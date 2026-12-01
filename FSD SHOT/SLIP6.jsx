import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

const isAuthorized = true;

// Protected Route
function ProtectedRoute({ children }) {
  return isAuthorized ? children : <Navigate to="/" replace />;
}

// Login Page
function Login() {
  return <h1>Login Page</h1>;
}

// Home Page
function Home() {
  return <h1>Welcome to Home Page!</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* Handle unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;