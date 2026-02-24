import { useState } from "react";
import INR1 from "./INR1.jsx";
import USD1 from "./USD1.JSX";

const rate = 83; // 1 USD = 83 INR

function App1() {
  const [amount, setAmount] = useState(0);
  const [currency, setCurrency] = useState("INR");

  const inr = currency === "USD" ? amount * rate : amount;
  const usd = currency === "INR" ? amount / rate : amount;

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold mb-5">Currency Converter</h1>

      <INR1 value={inr} setAmount={setAmount} setCurrency={setCurrency} />
      <USD1 value={usd} setAmount={setAmount} setCurrency={setCurrency} />
    </div>
  );
}

export default App1;
