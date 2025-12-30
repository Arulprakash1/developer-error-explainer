function ErrorOutput({ result }) {
  if (!result) return null;

  return (
    <div className="output-box">
      <p><strong>Error Type</strong></p>
      <p>{result.type}</p>

      <p><strong>Explanation</strong></p>
      <p>{result.explanation}</p>

      <p><strong>Suggested Fix</strong></p>
      <p>{result.fix}</p>
    </div>
  );
}

export default ErrorOutput;
