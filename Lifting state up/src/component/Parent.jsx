import { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Parent Component</h2>
      <ChildA count={count} />
      <ChildB setCount={setCount} />
    </div>
  );
}

export default Parent;
