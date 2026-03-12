import { useState } from "react";
import Button from "./components/Button";

function App() {
  const [count, setCount] = useState<number>(0);

  const handleSubmit = () => {
    setCount((prev: number) => prev + 1);
    alert("Submit");
  };

  return (
    <div>
      <h1>Hello, React {count}</h1>
      <Button
        styles={{
          backgroundColor: "#444",
          fontSize: 12,
          padding: "4px 8px",
          borderRadius: "4px",
        }}
        text="Submit"
        data={{ message: "Success", code: 200 }}
        handleSubmit={handleSubmit}
      />
    </div>
  );
}

export default App;
