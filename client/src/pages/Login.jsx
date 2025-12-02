import React, { useState } from "react";
import { supabase } from "../services/supabaseClient";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      showToast("danger", error.message);
    } else {
      showToast("success", "Logged in successfully!");
      navigate("/");
    }
  }

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card shadow-sm p-4" style={{ width : "380px" }}>
        <h3 className="mb-3 text-center fw-semibold">Login</h3>

        <form onSubmit={handleLogin}>
          
          {/* Email */}
          <div className="mb-3">
            <label htmlFor="login-email" className="form-label fw-medium">
              Email
            </label>
            <input
              id="login-email"
              name="login-email"
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="login-password" className="form-label fw-medium">
              Password
            </label>
            <input
              id="login-password"
              name="login-password"
              type="password"
              className="form-control"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary w-100 d-flex justify-content-center align-items-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Logging in…
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
