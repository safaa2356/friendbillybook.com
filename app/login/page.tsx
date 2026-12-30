"useuse client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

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
    const { error } = await supabase.auth.signInWithPassword({
      [isEmail ? "email" : "phone"]: identifier,
      password,
    });

    if (error) {
      setError(error.message);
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
      setError("Please enter your email or phone first.");
      return;
    }
    const isEmail = identifier.includes("@");
    if (!isEmail) {
      setError("Password reset is currently supported for email.");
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
        <h1 className="mb-6 text-2xl font-bold">Login to FriendBillyBook</h1>
        
        {error && <p className="mb-4 text-red-500">{error}</p>}
        {message && <p className="mb-4 text-green-500">{message}</p>}

        <form onSubmit={handlePasswordLogin} className="space-y-4">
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
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="mt-4 text-right">
          <button
            type="button"
            onClick={handleResetPassword}
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-300"></div>
          <span className="text-gray-500 text-sm">or continue with</span>
          <div className="h-px flex-1 bg-gray-300"></div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleOAuthLogin("google")}
            className="w-full rounded-md border border-gray-300 p-2 text-sm font-medium hover:bg-gray-50"
          >
            Continue with Gmail (Google)
          </button>
          <button
            onClick={() => handleOAuthLogin("apple")}
            className="w-full rounded-md border border-gray-300 p-2 text-sm font-medium hover:bg-gray-50"
          >
            Continue with Apple
          </button>
        </div>
      </div>
    </div>
  );
}
