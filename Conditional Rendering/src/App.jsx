import { useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMorning, setIsMorning] = useState(true);
  const [hasError, setHasError] = useState(true);

  function renderLoginMessage() {
    if (isLoggedIn) {
      return <p>Welcome Back!</p>;
    } else {
      return <p>Please Log in!</p>;
    }
  }

  return (
    <div>
      <h2>1. if statement example</h2>
      {renderLoginMessage()}
      <button onClick={() => setIsLoggedIn((prev) => !prev)}>
        Toggle Login
      </button>

      <h2>2. Ternary Operator Example</h2>
      <p>{isMorning ? "Good Morning" : "Good Evening!"}</p>

      <h2>3. Logical AND Example</h2>
      {hasError && <p style={{ color: "red" }}>Something went wrong!</p>}
    </div>
  );
}

export default App;
