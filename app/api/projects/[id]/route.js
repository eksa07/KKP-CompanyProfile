import { NextResponse } from "next/server";
import pool from "@/lib/db"; // Koneksi database MySQL
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary menggunakan kredensial dari .env.local
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 1. GET: Mengambil detail satu proyek berdasarkan ID untuk form edit
export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const [rows] = await pool.query("SELECT * FROM projects WHERE id = ?", [id]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "Proyek tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Gagal mengambil data proyek:", error);
    return NextResponse.json({ error: "Gagal memuat data dari server." }, { status: 500 });
  }
}

// 2. PUT: Memperbarui data proyek (teks dan/atau galeri foto baru)
export async function PUT(request, { params }) {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const data = await request.formData();
    const title = data.get("title");
    const slug = data.get("slug");
    const client_name = data.get("client_name");
    const description = data.get("description");
    
    // Mengambil semua file yang diunggah dengan key "gallery"
    const imageFiles = data.getAll("gallery");

    if (!title || !slug) {
      return NextResponse.json({ error: "Judul dan Slug wajib diisi!" }, { status: 400 });
    }

    // Ambil data lama (thumbnail & gallery) dari database terlebih dahulu
    const [oldRows] = await pool.query("SELECT thumbnail, gallery FROM projects WHERE id = ?", [id]);
    if (oldRows.length === 0) {
      return NextResponse.json({ error: "Proyek tidak ditemukan." }, { status: 404 });
    }

    let thumbnailUrl = oldRows[0].thumbnail;
    let galleryUrls = [];
    
    // Parsing gallery lama jika berbentuk string JSON
    try {
      galleryUrls = oldRows[0].gallery ? JSON.parse(oldRows[0].gallery) : [thumbnailUrl];
    } catch (e) {
      galleryUrls = [thumbnailUrl];
    }

    // Cek apakah user mengunggah file foto BARU
    const hasNewFiles = imageFiles && imageFiles.length > 0 && imageFiles[0].size > 0 && typeof imageFiles[0] === "object";

    if (hasNewFiles) {
      let newUploadedUrls = [];

      // Looping upload foto baru ke Cloudinary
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

        newUploadedUrls.push(uploadResponse.secure_url);
      }

      // Jika ada foto baru, timpa dengan galeri baru yang diupload
      galleryUrls = newUploadedUrls;
      thumbnailUrl = newUploadedUrls[0]; // Foto pertama dari upload baru jadi thumbnail utama
    }

    const galleryJson = JSON.stringify(galleryUrls);

    // Update data di database MySQL (Tanpa completion_date)
    await pool.query(
      "UPDATE projects SET title = ?, slug = ?, client_name = ?, description = ?, thumbnail = ?, gallery = ? WHERE id = ?",
      [title, slug, client_name || null, description, thumbnailUrl, galleryJson, id]
    );

    return NextResponse.json({
      success: true,
      message: "Proyek berhasil diperbarui!",
    });
  } catch (error) {
    console.error("Gagal memperbarui proyek:", error);
    return NextResponse.json({ error: "Gagal menyimpan perubahan ke server." }, { status: 500 });
  }
}

// 3. DELETE: Menghapus proyek
export async function DELETE(request, { params }) {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const [result] = await pool.query("DELETE FROM projects WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: "Proyek tidak ditemukan." }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Proyek berhasil dihapus!",
    });
  } catch (error) {
    console.error("Gagal menghapus proyek:", error);
    return NextResponse.json({ error: "Gagal menghapus proyek dari server." }, { status: 500 });
  }
}