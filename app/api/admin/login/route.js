import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: "Username dan password wajib diisi!" }, { status: 400 });
    }

    // Mengambil data dari tabel 'users'
    const [rows] = await pool.query("SELECT * FROM users WHERE username = ?", [username]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Username atau password salah!" }, { status: 401 });
    }

    const user = rows[0];

    // Cek kecocokan password
    if (user.password !== password) {
      return NextResponse.json({ error: "Username atau password salah!" }, { status: 401 });
    }

    // 1. Siapkan Response sukses dan kirimkan data role-nya
    const response = NextResponse.json({ 
      success: true, 
      message: "Login berhasil!",
      user: {
        username: user.username,
        name: user.name,
        role: user.role // <-- Role diambil dari database
      }
    });

    // 2. Simpan sesi ke dalam Cookie (Biar Sidebar & Middleware tahu siapa yang login)
    // Cookie ini akan bertahan selama 1 hari
    response.cookies.set({
      name: 'user_session',
      value: JSON.stringify({ 
        username: user.username, 
        role: user.role 
      }),
      httpOnly: false, // Diset false agar bisa dibaca oleh komponen Client (Sidebar)
      path: '/',
      maxAge: 60 * 60 * 24 // 1 hari dalam satuan detik
    });

    return response;

  } catch (error) {
    console.error("Gagal melakukan login:", error);
    return NextResponse.json({ error: "Terjadi kesalahan pada server." }, { status: 500 });
  }
}