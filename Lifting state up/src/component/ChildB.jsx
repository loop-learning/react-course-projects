function ChildB({ setCount }) {
  return (
    <div>
      <h2>Child B</h2>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
      >
        Increment Count
      </button>
    </div>
  );
}

export default ChildB;
