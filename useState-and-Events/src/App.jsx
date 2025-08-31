import { useState } from "react";
// import Welcome from "./component/Welcome";

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div className="counter-container">
      <div className="counter-value">Count: {count}</div>
      <button onClick={handleClick} className="counter-button">
        Counter Increment
      </button>
    </div>
  );
}

export default App;
