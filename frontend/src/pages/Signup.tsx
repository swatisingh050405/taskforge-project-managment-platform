
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
} from "lucide-react";

import AuthLayout from "../components/layouts/AuthLayout";
import SocialLogin from "../components/auth/SocialLogin";
import { signup } from "../services/authService";
import "./Auth.css";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signup({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      setSuccess("Account created successfully! You can now log in.");

      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout activeTab="signup">
      <div className="auth-heading">
        <h2>Create Account</h2>
        <p>Get started with your TaskForge workspace</p>
      </div>

      <form className="auth-form" onSubmit={handleSignup}>
        <div className="form-group">
          <label htmlFor="name">Full name</label>
          <div className="input-wrap">
            <User size={18} className="input-icon" />
            <input
              id="name"
              type="text"
              placeholder="Full Name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="signup-email">Email address</label>
          <div className="input-wrap">
            <Mail size={18} className="input-icon" />
            <input
              id="signup-email"
              type="email"
              placeholder="Email Address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="signup-password">Password</label>
          <div className="input-wrap">
            <Lock size={18} className="input-icon" />
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <label className="terms-option">
          <input type="checkbox" required />
          <span>
            I agree to the Terms of Service and Privacy Policy
          </span>
        </label>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {success && (
          <p className="auth-success" role="status">
            {success}
          </p>
        )}

        <button
          type="submit"
          className="auth-submit"
          disabled={loading}
        >
          {loading ? (
            "Creating Account..."
          ) : (
            <>
              Create Account <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>

      <SocialLogin />

      <p className="auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthLayout>
  );
}
