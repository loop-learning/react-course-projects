import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function GrandChild() {
  const { theme } = useContext(ThemeContext);

  return (
    <div>
      <h3>Grandchild Component</h3>
      <p>Current theme: {theme}</p>
    </div>
  );
}

export default GrandChild;
