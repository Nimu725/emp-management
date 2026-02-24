import { useState } from "react";
import USD from "./USD";
import Dinar from "./Dinar";

const usdRate = 83;      // 1 USD = 83 INR
const dinarRate = 270;   // 1 Dinar = 270 INR

function INR() {
  const [rupees, setRupees] = useState(0);

  const usd = rupees / usdRate;
  const dinar = rupees / dinarRate;

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold">Currency Conversion</h1>

      {/* Parent Input */}
      <div className="m-4">
        <label>Indian Rupees (Parent): </label>
        <input
          className="border p-1"
          type="number"
          value={rupees}
          onChange={(e) => setRupees(Number(e.target.value))}
        />
      </div>

      {/* Children */}
      <USD value={usd} />
      <Dinar value={dinar} />
    </div>
  );
}

export default INR;
