import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM partners ORDER BY id DESC");
    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Gagal mengambil data partners:", error);
    return NextResponse.json({ success: false, error: "Gagal mengambil data partners" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, logo_url } = await request.json();
    
    if (!name || !logo_url) {
      return NextResponse.json({ success: false, error: "Nama dan URL Logo wajib diisi!" }, { status: 400 });
    }

    await pool.query("INSERT INTO partners (name, logo_url) VALUES (?, ?)", [name, logo_url]);
    return NextResponse.json({ success: true, message: "Partner berhasil ditambahkan" });
  } catch (error) {
    console.error("Gagal menambah partner:", error);
    return NextResponse.json({ success: false, error: "Gagal menambah partner ke database" }, { status: 500 });
  }
}