import { useState } from "react";
import { supabase } from "./supabase";
import TaskFlow from "./TaskFlow";

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = isSignUp
      ? await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } },
        })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) setError(error.message);
    setLoading(false);
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="brand-badge">
          <span className="brand-dot" />
          VoluntarytaskBoard • Live Workspace
        </div>
        <h1>Move your project from group chat to done.</h1>
        <p>Every task has an owner, a deadline and a place on the board.</p>
        <TaskFlow />
      </header>

      <main>
        <h2>{isSignUp ? "Create account" : "Log in"}</h2>
        <p className="auth-subtitle">
          {isSignUp
            ? "Join your team to track tasks, deadlines, and progress."
            : "Sign in to manage tasks, deadlines, and team progress."}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </label>
          <button disabled={loading}>
            {loading ? "Please wait..." : isSignUp ? "Sign up" : "Log in"}
          </button>
        </form>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          className="link"
          onClick={() => {
            setIsSignUp(!isSignUp);
            setError("");
          }}
        >
          {isSignUp ? "Already have an account? Log in" : "New here? Sign up"}
        </button>

        <div className="auth-footer">
          Role-based access • Real-time board sync
        </div>
      </main>
    </div>
  );
}