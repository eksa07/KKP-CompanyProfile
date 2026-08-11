"use client";

import { useState } from "react";

export default function LoginForm() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    // nanti diganti fetch API Login
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#181818] p-8 shadow-xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white">
          Welcome Back
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Login to Admin Panel
        </p>

        <p className="text-sm text-gray-500">
          Enter your credentials to continue
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Username
          </label>

          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter username"
            className="w-full rounded-lg border border-white/10 bg-[#111111] px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-300">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full rounded-lg border border-white/10 bg-[#111111] px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-yellow-500 py-3 font-semibold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}