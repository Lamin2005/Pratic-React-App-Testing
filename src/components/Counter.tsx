import useCounter from "../hook/useCounter";

function Counter() {
  const { counter, increase, decrease } = useCounter();

  return (
    <div>
      <h1>Counter App</h1>

      <p>Count: {counter}</p>

      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </div>
  );
}

export default Counter;
