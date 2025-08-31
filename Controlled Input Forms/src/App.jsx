import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value); // Update state as user types
    console.log(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted Name ${name}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Enter your name:</label>
        <input type="text" value={name} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
