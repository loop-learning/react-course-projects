import "./App.css";
import Welcome from "./component/Welcome";

function App() {
  let name = "John";
  return (
    <div>
      <Welcome />
      <p>Test {name}</p>
    </div>
  );
}

export default App;
