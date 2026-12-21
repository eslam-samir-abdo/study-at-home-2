import useCounter from "../custom/useCounter";

export default function CounterTwo() {
  const { count, increase, decrease } = useCounter();

  return (
    <div>
      <h2>Counter Two: {count}</h2>

      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  );
}