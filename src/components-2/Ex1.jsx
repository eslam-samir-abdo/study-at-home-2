import useCounter from "../custom/useCounter";

export default function CounterOne() {
  const { count, increase, decrease } = useCounter();

  return (
    <div>
      <h2>Counter One: {count}</h2>

      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  );
}