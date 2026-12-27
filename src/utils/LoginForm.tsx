import { useState } from "react";

interface ResultObj {
  email: string;
  password: string;
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<ResultObj | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Email and Password are required");
      return;
    }

    setError("");
    setResult({ email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div>
        <label htmlFor="email">Email</label>
        <input
          data-testid="email"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          data-testid="password"
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit" data-testid="submit-button">
        Login
      </button>

      {result && (
        <div>
          <h3>Login Result</h3>
          <p>Email: {result.email}</p>
          <p>Password: {result.password}</p>
        </div>
      )}
    </form>
  );
}

export default LoginForm;
