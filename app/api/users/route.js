import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT id, username, role FROM users");
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Gagal mengambil data user:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data user" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { username, password, role } = await request.json();
    
    if (!username || !password || !role) {
      return NextResponse.json({ success: false, error: "Semua field wajib diisi!" }, { status: 400 });
    }

    await pool.query("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", [username, password, role]);
    return NextResponse.json({ success: true, message: "User berhasil ditambahkan" });
  } catch (error) {
    console.error("Gagal menambah user:", error);
    return NextResponse.json({ success: false, error: "Gagal menambah user" }, { status: 500 });
  }
}