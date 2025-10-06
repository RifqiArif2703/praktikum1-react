const Counter = () => {
  const [count, setCount] = React.useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Counter</h2>
      <h3>{count}</h3>
      <button onClick={decrement} style={{ marginRight: "10px" }}>-1</button>
      <button onClick={increment}>+1</button>
    </div>
  );
};

const myApp = <Counter />;
ReactDOM.createRoot(document.getElementById("root")).render(myApp);
