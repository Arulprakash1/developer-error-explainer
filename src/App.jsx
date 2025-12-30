import { useState } from "react";
import ErrorInput from "./components/ErrorInput";
import ErrorOutput from "./components/ErrorOutput";
import { errorRules } from "./rules/errorRules";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const explainError = (text) => {
    if (!text.trim()) {
      setResult(null);
      return;
    }

    for (let rule of errorRules) {
      if (text.includes(rule.pattern)) {
        setResult({
          type: rule.type,
          explanation: rule.explanation,
          fix: rule.fix
        });
        return;
      }
    }

    setResult({
      type: "Unknown Error",
      explanation:
        "The error does not match any supported error patterns.",
      fix:
        "Ensure the error is one of the supported HTTP errors, Java exceptions, or JSON errors."
    });
  };

  return (
    <div className="app-container">
      <h1 className="app-title">
        Developer Error & API Response Explainer
      </h1>

      <p className="app-subtitle">
        Paste an error or API response to understand what it means and how to fix it.
      </p>

      <ErrorInput
        value={input}
        onChange={(value) => {
          setInput(value);
          explainError(value);
        }}
      />

      <ErrorOutput result={result} />
    </div>
  );
}

export default App;
