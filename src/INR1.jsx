function INR1({ value, setAmount, setCurrency }) {
  return (
    <div className="m-3">
      <label>INR: </label>
      <input
        className="border p-1"
        type="number"
        value={value}
        onChange={(e) => {
          setCurrency("INR");
          setAmount(Number(e.target.value));
        }}
      />
    </div>
  );
}

export default INR1;
