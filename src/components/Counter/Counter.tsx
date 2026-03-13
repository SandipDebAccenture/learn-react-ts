import { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  const handleIncrement = () => {
    setCounter((prev: number) => prev + 1);
  };
  return (
    <div>
      <p>Count: {counter}</p>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}
