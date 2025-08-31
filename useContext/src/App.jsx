import { useState } from "react";
import "./App.css";
import Child from "./component/Child";
import ThemeContext from "./context/ThemeContext";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div>
        <h1>useContext example</h1>
        <button
          onClick={() => {
            setTheme((prev) => (prev === "light" ? "dark" : "light"));
          }}
        >
          Toggle Theme color
        </button>
        <Child />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
