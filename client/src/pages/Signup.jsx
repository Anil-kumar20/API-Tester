import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const { error } = await signup(email, password);

    if (error) {
      showToast("danger", error.message);
    } else {
      showToast("success", "Signup successful! Please check your email.");
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth : "450px" }}>
      <h3 className="mb-4">Sign Up</h3>

      <form onSubmit={handleSubmit}>

        {/* EMAIL */}
        <div className="mb-3">
          <label htmlFor="signup-email" className="form-label">
            Email
          </label>
          <input
            id="signup-email"
            name="signup-email"
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label htmlFor="signup-password" className="form-label">
            Password
          </label>
          <input
            id="signup-password"
            name="signup-password"
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-success w-100">Create Account</button>
      </form>
    </div>
  );
}
