"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function RegisterPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const isEmail = identifier.includes("@");
    const { error } = await supabase.auth.signUp({
      [isEmail ? "email" : "phone"]: identifier,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setMessage("Account created! Check your email or phone for verification.");
    }
    setLoading(false);
  };

  const handleOAuthSignup = async (provider: "google" | "apple") => {
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) setError(error.message);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-6 text-2xl font-bold">Create an Account</h1>

        {error && <p className="mb-4 text-red-500">{error}</p>}
        {message && <p className="mb-4 text-green-500">{message}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email or Phone Number</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-blue-600 p-2 text-white hover:bg-blue-700"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-300"></div>
          <span className="text-gray-500 text-sm">or sign up with</span>
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleOAuthSignup("google")}
            className="w-full rounded-md border border-gray-300 p-2 text-sm font-medium hover:bg-gray-50"
          >
            Sign up with Google (Gmail)
          </button>
          <button
            onClick={() => handleOAuthSignup("apple")}
            className="w-full rounded-md border border-gray-300 p-2 text-sm font-medium hover:bg-gray-50"
          >
            Sign up with Apple
          </button>
        </div>
      </div>
    </div>
  );
}
