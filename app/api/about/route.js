import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// GET: Mengambil data dari database
export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM about_section LIMIT 1");
    if (rows.length === 0) {
      return NextResponse.json({ error: "Data tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error("Gagal mengambil data about:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// PUT: Memperbarui data
export async function PUT(request) {
  try {
    const formData = await request.formData();
    
    const id = formData.get("id"); 
    const title = formData.get("title");
    const highlight_title = formData.get("highlight_title");
    const description = formData.get("description");
    const experience_years = formData.get("experience_years");
    const featuresStr = formData.get("features");
    const stat1_number = formData.get("stat1_number");
    const stat1_text = formData.get("stat1_text");
    const stat2_number = formData.get("stat2_number");
    const stat2_text = formData.get("stat2_text");
    
    const imageFile = formData.get("image_url");

    // Format fitur ke JSON array (dipisahkan koma)
    let featuresJson = JSON.stringify([]);
    if (featuresStr) {
      const arr = featuresStr.split(",").map(item => item.trim()).filter(item => item !== "");
      featuresJson = JSON.stringify(arr);
    }

    // Ambil data lama untuk link gambar kalau admin tidak upload gambar baru
    const [oldData] = await pool.query("SELECT image_url FROM about_section WHERE id = ?", [id]);
    let imageUrl = oldData.length > 0 ? oldData[0].image_url : "";

    // Upload ke Cloudinary JIKA ada file gambar baru yang dipilih
    if (imageFile && imageFile.name) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64Image = `data:${imageFile.type};base64,${buffer.toString("base64")}`;

      const uploadResponse = await cloudinary.uploader.upload(base64Image, {
        folder: "about_swk", // Folder khusus di Cloudinary
      });
      imageUrl = uploadResponse.secure_url;
    }

    // Update data ke MySQL
    await pool.query(
      `UPDATE about_section SET 
        title = ?, 
        highlight_title = ?, 
        description = ?, 
        image_url = ?, 
        experience_years = ?, 
        features = ?, 
        stat1_number = ?, 
        stat1_text = ?, 
        stat2_number = ?, 
        stat2_text = ?
       WHERE id = ?`,
      [
        title, highlight_title, description, imageUrl, experience_years, 
        featuresJson, stat1_number, stat1_text, stat2_number, stat2_text, id
      ]
    );

    return NextResponse.json({ message: "Data About berhasil diperbarui" });
  } catch (error) {
    console.error("Gagal update about:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}