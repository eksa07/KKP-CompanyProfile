import pool from "@/lib/db";
import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Fungsi pembantu upload ke Cloudinary dengan folder dinamis
const uploadToCloudinary = (buffer, folderName) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: folderName }, 
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const routeId = resolvedParams.id; // Menangkap 'beranda' atau 'portfolio'

    if (routeId === "beranda") {
      const [rows] = await pool.query("SELECT * FROM hero_section LIMIT 1");
      if (rows.length === 0) {
        await pool.query(
          "INSERT INTO hero_section (id, title, description, wa_link) VALUES (1, 'Solusi Fabrikasi Berkualitas', 'SWK Solution Work menyediakan berbagai layanan...', '')"
        );
        const [newRows] = await pool.query("SELECT * FROM hero_section LIMIT 1");
        return NextResponse.json(newRows[0]);
      }
      return NextResponse.json(rows[0]);
    } 
    else if (routeId === "portfolio") {
      const [rows] = await pool.query("SELECT * FROM hero_portfolio LIMIT 1");
      if (rows.length === 0) {
        await pool.query(
          "INSERT INTO hero_portfolio (id, title, description) VALUES (1, 'Portofolio Proyek', 'Bukti dedikasi dan kualitas kami...')"
        );
        const [newRows] = await pool.query("SELECT * FROM hero_portfolio LIMIT 1");
        return NextResponse.json(newRows[0] || {});
      }
      return NextResponse.json(rows[0] || {});
    }

    return NextResponse.json({ error: "Route tidak valid" }, { status: 400 });
  } catch (error) {
    console.error("Gagal mengambil data hero:", error);
    return NextResponse.json({ error: "Gagal mengambil data ke server" }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const resolvedParams = await params;
    const routeId = resolvedParams.id;

    const formData = await request.formData();
    const title = formData.get("title");
    const description = formData.get("description");
    const imageFile = formData.get("image") || formData.get("image_url");

    if (!title || !description) {
      return NextResponse.json({ error: "Judul dan deskripsi wajib diisi!" }, { status: 400 });
    }

    let imageUrl = null;

    if (imageFile && imageFile.size > 0 && typeof imageFile === "object") {
      try {
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        // Folder Cloudinary dipisah otomatis
        const folderName = routeId === "beranda" ? "swk_hero" : "swk_portfolio";

        const uploadResult = await uploadToCloudinary(buffer, folderName);
        imageUrl = uploadResult.secure_url;
      } catch (uploadError) {
        console.error("Gagal upload gambar ke Cloudinary:", uploadError);
        return NextResponse.json({ error: "Gagal mengunggah gambar ke server" }, { status: 500 });
      }
    }

    // Eksekusi Update Berdasarkan Kategori (Beranda vs Portfolio)
    if (routeId === "beranda") {
      const waLink = formData.get("wa_link") || "";
      if (imageUrl) {
        await pool.query(
          "UPDATE hero_section SET title = ?, description = ?, image_url = ?, wa_link = ? WHERE id = 1",
          [title, description, imageUrl, waLink]
        );
      } else {
        await pool.query(
          "UPDATE hero_section SET title = ?, description = ?, wa_link = ? WHERE id = 1",
          [title, description, waLink]
        );
      }
    } 
    else if (routeId === "portfolio") {
      const id = formData.get("id") || 1;
      // Portfolio bersih dari wa_link karena kolomnya sudah kamu drop
      if (imageUrl) {
        await pool.query(
          "UPDATE hero_portfolio SET title = ?, description = ?, image_url = ? WHERE id = ?",
          [title, description, imageUrl, id]
        );
      } else {
        await pool.query(
          "UPDATE hero_portfolio SET title = ?, description = ? WHERE id = ?",
          [title, description, id]
        );
      }
    } else {
      return NextResponse.json({ error: "Route tidak valid" }, { status: 400 });
    }

    return NextResponse.json({ message: "Data berhasil diperbarui!" });
  } catch (error) {
    console.error("Gagal memperbarui data:", error);
    return NextResponse.json({ error: "Gagal menyimpan perubahan ke database." }, { status: 500 });
  }
}