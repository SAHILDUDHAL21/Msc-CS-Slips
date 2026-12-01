import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <h1>My React Application</h1>

      <nav>
        <Link to="/">Home</Link> | {" "}
        <Link to="/about">About</Link> | {" "}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

// Home Page
function Home() {
  return (
    <div>
      <h2>Home Page</h2>
      <p>Welcome to our React Application!</p>
    </div>
  );
}

// About Page
function About() {
  return (
    <div>
      <h2>About Page</h2>
      <p>This application is created using React Router DOM.</p>
    </div>
  );
}

// Contact Page
function Contact() {
  return (
    <div>
      <h2>Contact Page</h2>
      <p>Email: example@gmail.com</p>
      <p>Phone: 9876543210</p>
      <p>Address: Pune, Maharashtra</p>
    </div>
  );
}

export default App;