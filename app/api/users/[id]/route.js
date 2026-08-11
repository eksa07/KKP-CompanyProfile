import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(request, context) {
  try {
    const params = await context.params;
    const id = params.id;
    
    await pool.query("DELETE FROM users WHERE id = ?", [id]);

    return NextResponse.json({ success: true, message: "User berhasil dihapus" });
  } catch (error) {
    console.error("Gagal menghapus user:", error);
    return NextResponse.json({ success: false, error: "Gagal menghapus user" }, { status: 500 });
  }
}