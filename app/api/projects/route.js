import { NextResponse } from "next/server";
import pool from "@/lib/db"; // Koneksi database MySQL
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary menggunakan kredensial dari .env.local
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 1. Fungsi GET: Mengambil semua data proyek dari database
export async function GET() {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, slug, client_name, description, thumbnail, gallery, created_at FROM projects ORDER BY created_at DESC"
    );

    return NextResponse.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    console.error("Database Query Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal memuat data proyek dari database.",
      },
      { status: 500 }
    );
  }
}

// 2. Fungsi POST: Mengunggah banyak gambar ke Cloudinary dan menyimpan data ke database
export async function POST(request) {
  try {
    const data = await request.formData();
    const title = data.get("title");
    const slug = data.get("slug");
    const client_name = data.get("client_name");
    const description = data.get("description");
    
    // Mengambil semua file dari input multiple dengan nama "gallery"
    const imageFiles = data.getAll("gallery");

    // Validasi input wajib
    if (!title || !slug || !imageFiles || imageFiles.length === 0 || !imageFiles[0].name) {
      return NextResponse.json(
        { error: "Judul, Slug, dan minimal satu Gambar wajib diisi!" },
        { status: 400 }
      );
    }

    let uploadedUrls = [];

    // Looping untuk mengunggah setiap foto ke Cloudinary secara berurutan
    for (const file of imageFiles) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadResponse = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: "swk_projects" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(buffer);
      });

      uploadedUrls.push(uploadResponse.secure_url);
    }

    // Foto pertama otomatis menjadi thumbnail kartu di halaman utama
    const thumbnail = uploadedUrls[0];
    
    // Ubah array kumpulan URL foto menjadi format teks JSON string untuk kolom database
    const galleryJson = JSON.stringify(uploadedUrls);

    // Simpan data teks, thumbnail, dan gallery JSON ke MySQL (Tanpa completion_date)
    await pool.query(
      "INSERT INTO projects (title, slug, client_name, description, thumbnail, gallery) VALUES (?, ?, ?, ?, ?, ?)",
      [title, slug, client_name || null, description, thumbnail, galleryJson]
    );

    return NextResponse.json({
      success: true,
      message: "Proyek beserta galeri fotonya berhasil ditambahkan!",
    });

  } catch (error) {
    console.error("Gagal memproses upload multi-foto:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan data ke server." },
      { status: 500 }
    );
  }
}