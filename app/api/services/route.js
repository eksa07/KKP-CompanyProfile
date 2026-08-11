import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary yang SUDAH SESUAI dengan .env milikmu
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM services ORDER BY created_at DESC");
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Gagal mengambil data services:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const formData = await request.formData();

    const title = formData.get("title");
    const slug = formData.get("slug");
    const short_description = formData.get("short_description");
    const description = formData.get("description");
    const featuresStr = formData.get("features");
    
    const thumbnailFile = formData.get("thumbnail"); 

    if (!title || !slug) {
      return NextResponse.json({ error: "Judul dan Slug wajib diisi" }, { status: 400 });
    }

    let imageUrl = "";
    if (thumbnailFile && thumbnailFile.name) {
      const bytes = await thumbnailFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64Image = `data:${thumbnailFile.type};base64,${buffer.toString("base64")}`;

      const uploadResponse = await cloudinary.uploader.upload(base64Image, {
        folder: "services_swk", 
      });
      imageUrl = uploadResponse.secure_url;
    }

    let featuresJson = JSON.stringify([]);
    if (featuresStr) {
      const arr = featuresStr.split(",").map((item) => item.trim());
      featuresJson = JSON.stringify(arr);
    }

    const [result] = await pool.query(
      "INSERT INTO services (title, slug, short_description, description, thumbnail, features) VALUES (?, ?, ?, ?, ?, ?)",
      [title, slug, short_description, description, imageUrl, featuresJson]
    );

    return NextResponse.json(
      { message: "Layanan berhasil ditambahkan", id: result.insertId },
      { status: 201 }
    );
  } catch (error) {
    console.error("Gagal menambah services:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}