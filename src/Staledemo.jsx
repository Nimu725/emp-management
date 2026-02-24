import { useState } from "react";

export default function StaleDemo() {
  const [wrongCount, setWrongCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  // ❌ Stale state problem
  const wrongIncrement = () => {
    setWrongCount(wrongCount + 1);
    setWrongCount(wrongCount + 1);
    setWrongCount(wrongCount + 1);
  };

  // ✅ Correct functional update
  const correctIncrement = () => {
    setCorrectCount(prev => prev + 1);
    setCorrectCount(prev => prev + 1);
    setCorrectCount(prev => prev + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
      <h1>Stale State Demonstration</h1>

      <hr />

      <h2>❌ Wrong Method (Direct Update)</h2>
      <h3>Count: {wrongCount}</h3>
      <button onClick={wrongIncrement}>Add 3</button>

      <hr />

      <h2>✅ Correct Method (Functional Update)</h2>
      <h3>Count: {correctCount}</h3>
      <button onClick={correctIncrement}>Add 3</button>
    </div>
  );
}
