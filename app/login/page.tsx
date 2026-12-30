"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const isEmail = identifier.includes("@");

    let authData;
    let authError;

    if (isEmail) {
      const res = await supabase.auth.signInWithPassword({
        email: identifier,
        password,
      });
      authData = res.data;
      authError = res.error;
    } else {
      const res = await supabase.auth.signInWithPassword({
        phone: identifier,
        password,
      });
      authData = res.data;
      authError = res.error;
    }

    if (authError) {
      setError(authError.message);
    } else {
      window.location.href = "/";
    }

    setLoading(false);
  };

  const handleOAuthLogin = async (provider: "google" | "apple") => {
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) setError(error.message);
  };

  const handleResetPassword = async () => {
    if (!identifier) {
      setError("Please enter your email or phone to reset password");
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(identifier, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Reset link sent! Check your inbox.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold text-center">Login</h1>

        {error && <p className="mb-4 text-red-500">{error}</p>}
        {message && <p className="mb-4 text-green-500">{message}</p>}

        <form onSubmit={handlePasswordLogin}>
          <div className="mb-4">
            <label className="block text-gray-700">Email or Phone</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={handleResetPassword}
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        <div className="my-6 flex items-center">
          <div className="h-px flex-1 bg-gray-300"></div>
          <span className="px-3 text-gray-500">OR</span>
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleOAuthLogin("google")}
            className="w-full rounded border py-2 text-gray-700 hover:bg-gray-50"
          >
            Continue with Gmail (Google)
          </button>
          <button
            onClick={() => handleOAuthLogin("apple")}
            className="w-full rounded border py-2 text-gray-700 hover:bg-gray-50"
          >
            Continue with Apple
          </button>
        </div>
      </div>
    </div>
  );
}
