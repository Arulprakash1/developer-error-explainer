export const errorRules = [
  // ---------------- HTTP ERRORS ----------------
  {
    pattern: "400",
    type: "HTTP 400 – Bad Request",
    explanation:
      "The server could not understand the request due to invalid syntax or malformed data.",
    fix:
      "Check request parameters, headers, and body format. Ensure JSON and query values are valid."
  },
  {
    pattern: "401",
    type: "HTTP 401 – Unauthorized",
    explanation:
      "Authentication failed or credentials were not provided.",
    fix:
      "Provide valid authentication credentials such as API keys or tokens."
  },
  {
    pattern: "403",
    type: "HTTP 403 – Forbidden",
    explanation:
      "The server understood the request but refuses to authorize it.",
    fix:
      "Check user permissions and access rights for the requested resource."
  },
  {
    pattern: "404",
    type: "HTTP 404 – Not Found",
    explanation:
      "The requested resource or endpoint does not exist on the server.",
    fix:
      "Verify the URL and ensure the endpoint is correctly defined."
  },
  {
    pattern: "500",
    type: "HTTP 500 – Internal Server Error",
    explanation:
      "The server encountered an unexpected condition that prevented it from fulfilling the request.",
    fix:
      "Check server logs to identify the root cause and fix internal issues."
  },

  // ---------------- JAVA EXCEPTIONS ----------------
  {
    pattern: "NullPointerException",
    type: "Java NullPointerException",
    explanation:
      "An attempt was made to access or modify an object reference that is null.",
    fix:
      "Ensure the object is properly initialized before use and add null checks."
  },
  {
    pattern: "IndexOutOfBoundsException",
    type: "Java IndexOutOfBoundsException",
    explanation:
      "An index was accessed that is outside the valid range of an array or list.",
    fix:
      "Check index boundaries and ensure loops stay within valid limits."
  },

  // ---------------- INVALID JSON ----------------
  {
    pattern: "Unexpected token",
    type: "Invalid JSON Format",
    explanation:
      "The JSON data contains a syntax error and cannot be parsed.",
    fix:
      "Validate JSON syntax, check missing commas, quotes, or brackets."
  }
];
