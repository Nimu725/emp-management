function USD1({ value, setAmount, setCurrency }) {
  return (
    <div className="m-3">
      <label>USD: </label>
      <input
        className="border p-1"
        type="number"
        value={value}
        onChange={(e) => {
          setCurrency("USD");
          setAmount(Number(e.target.value));
        }}
      />
    </div>
  );
}

export default USD1;
