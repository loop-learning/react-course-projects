import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState(null);

  // useEffect(() => {
  //   console.log("Component rendered or count changed:", count);
  // }, [count]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://jsonplaceholder.typicode.com/users/1");
      const data = await res.json();
      setUser(data);
    };

    fetchData();

    // fetch("http://jsonplaceholder.typicode.com/users/1")
    //   .then((res) => res.json())
    //   .then((data) => setUser(data));
  }, []);

  return (
    <div>
      {/* <h2>useEfftect Example</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button> */}
      <h2>User Info</h2>
      {user ? <p>Name: {user.username}</p> : <p>loading...</p>}
    </div>
  );
}

export default App;
