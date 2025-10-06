class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h2>Counter</h2>
        <h3>{this.state.count}</h3>
        <button onClick={this.decrement} style={{ marginRight: "10px" }}>-1</button>
        <button onClick={this.increment}>+1</button>
      </div>
    );
  }
}

const myApp = <Counter />;
ReactDOM.createRoot(document.getElementById("root")).render(myApp);
