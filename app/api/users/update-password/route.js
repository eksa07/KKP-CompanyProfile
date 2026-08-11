import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function PUT(request) {
  try {
    const { id, newPassword } = await request.json();

    if (!id || !newPassword) {
      return NextResponse.json({ success: false, error: "ID dan password baru wajib diisi" }, { status: 400 });
    }

    await pool.query("UPDATE users SET password = ? WHERE id = ?", [newPassword, id]);
    return NextResponse.json({ success: true, message: "Password berhasil diperbarui" });
  } catch (error) {
    console.error("Gagal update password:", error);
    return NextResponse.json({ success: false, error: "Gagal memperbarui password" }, { status: 500 });
  }
}