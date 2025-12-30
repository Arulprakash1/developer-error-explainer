function ErrorInput({ value, onChange }) {
  return (
    <textarea
      placeholder="Paste error or log here..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={6}
      style={{ width: "100%", padding: "10px" }}
    />
  );
}

export default ErrorInput;
