import pool from "@/lib/db";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Fungsi pembantu untuk mengunggah file (Buffer) ke Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "swk_hero" }, 
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM hero_section LIMIT 1");
    
    // Jika tabel kosong, buatkan baris default id = 1 agar tidak error di frontend
    if (rows.length === 0) {
      await pool.query(
        "INSERT INTO hero_section (id, title, description, wa_link) VALUES (1, 'Solusi Fabrikasi Berkualitas', 'SWK Solution Work menyediakan berbagai layanan...', '')"
      );
      const [newRows] = await pool.query("SELECT * FROM hero_section LIMIT 1");
      return NextResponse.json({ success: true, data: newRows[0] });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Gagal mengambil teks beranda:", error);
    return NextResponse.json({ success: false, error: "Gagal mengambil data teks beranda" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const formData = await request.formData();
    const title = formData.get("title");
    const description = formData.get("description");
    const waLink = formData.get("wa_link");
    const imageFile = formData.get("image");

    if (!title || !description) {
      return NextResponse.json({ success: false, error: "Judul dan deskripsi wajib diisi!" }, { status: 400 });
    }

    let imageUrl = null;

    // CEK & UPLOAD GAMBAR KE CLOUDINARY (JIKA ADA FILE BARU)
    if (imageFile && imageFile.size > 0 && typeof imageFile === "object") {
      try {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const uploadResult = await uploadToCloudinary(buffer);
        imageUrl = uploadResult.secure_url;
      } catch (uploadError) {
        console.error("Gagal upload gambar ke Cloudinary:", uploadError);
        return NextResponse.json({ success: false, error: "Gagal mengunggah gambar ke server" }, { status: 500 });
      }
    }

    // UPDATE DATABASE MYSQL
    if (imageUrl) {
      await pool.query(
        "UPDATE hero_section SET title = ?, description = ?, image_url = ?, wa_link = ? WHERE id = 1",
        [title, description, imageUrl, waLink || ""]
      );
    } else {
      await pool.query(
        "UPDATE hero_section SET title = ?, description = ?, wa_link = ? WHERE id = 1",
        [title, description, waLink || ""]
      );
    }

    return NextResponse.json({ 
      success: true, 
      message: "Teks beranda berhasil diperbarui!",
      new_image_url: imageUrl 
    });
  } catch (error) {
    console.error("Gagal memperbarui teks beranda:", error);
    return NextResponse.json({ success: false, error: "Gagal menyimpan perubahan ke database" }, { status: 500 });
  }
}