"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Gagal terhubung ke server. Pastikan API sudah benar.");
      }

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Gagal melakukan login.");
      }

      router.push("/admin/portfolio");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f7f9] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-gray-100 to-white px-4 py-12 font-sans relative">
      
      {/* Kotak Card dibuat JUMBO dengan max-w-3xl (sekitar 768px) dan padding p-10/p-16 */}
      <div className="relative z-10 w-full max-w-3xl rounded-[28px] bg-white p-10 sm:p-16 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
        
        <div className="mb-10 flex flex-col items-center text-center">
          <img 
            src="/images/logo1.png" 
            alt="SWK Solution Work" 
            className="w-56 sm:w-64 h-auto object-contain mb-5" 
          />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Selamat Datang</h2>
          <p className="text-base sm:text-lg text-gray-500 mt-2 font-medium">Masuk ke Panel Admin</p>
        </div>

        {error && (
          <div className="mb-8 flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-base text-red-600 border border-red-100 font-semibold shadow-sm">
            <svg className="w-6 h-6 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-8">
          <div>
            <label className="block text-base font-bold text-gray-800 mb-2.5 ml-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-2xl border border-gray-300 px-6 py-4.5 text-gray-900 text-lg focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10 transition-all placeholder:text-gray-400"
              placeholder="Masukkan username Anda"
              required
            />
          </div>

          <div>
            <label className="block text-base font-bold text-gray-800 mb-2.5 ml-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-gray-300 pl-6 pr-14 py-4.5 text-gray-900 text-lg focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-600/10 transition-all placeholder:text-gray-400"
                placeholder="Masukkan password Anda"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-5 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
              >
                {showPassword ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center pt-2">
            <input
              type="checkbox"
              id="remember"
              className="w-5 h-5 rounded border-gray-300 text-[#1b3b6d] focus:ring-[#1b3b6d] focus:ring-2 cursor-pointer"
            />
            <label htmlFor="remember" className="ml-3 text-base text-gray-600 font-medium cursor-pointer select-none">
              Ingat Saya
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 rounded-2xl bg-[#1b3b6d] hover:bg-[#12284c] text-white px-6 py-5 font-bold text-lg shadow-xl shadow-[#1b3b6d]/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Memverifikasi..." : "Masuk ke Dashboard"}
          </button>
        </form>
        
        <div className="mt-10 text-center pt-4 border-t border-gray-100">
          <Link href="/" className="text-base text-gray-500 hover:text-gray-800 transition-colors font-medium">
            &larr; Kembali ke Halaman Utama
          </Link>
        </div>

      </div>

      <div className="absolute bottom-6 w-full text-center text-sm text-gray-400">
        &copy; 2026 SWK Solution Work. All Rights Reserved.
      </div>
    </div>
  );
}