
import React, { useState } from "react";

function App() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Sign-In / Sign-Out</h1>

      {isLogin ? (
        <>
          <h2>Hello, Welcome in Home Page!</h2>

          <button onClick={() => setIsLogin(false)}>
            Sign Out
          </button>
        </>
      ) : (
        <>
          <h2>Please sign in first</h2>

          <button onClick={() => setIsLogin(true)}>
            Sign In
          </button>
        </>
      )}
    </div>
  );
}

export default App;
