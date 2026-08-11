import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { v2 as cloudinary } from "cloudinary";

// Konfigurasi Cloudinary yang SUDAH SESUAI dengan .env milikmu
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function PUT(request, { params }) {
  try {
    // PERBAIKAN: Await params sebelum mengakses id (Untuk Next.js terbaru)
    const resolvedParams = await params;
    const id = resolvedParams.id;

    const formData = await request.formData();

    const title = formData.get("title");
    const slug = formData.get("slug");
    const short_description = formData.get("short_description");
    const description = formData.get("description");
    const featuresStr = formData.get("features");
    
    const thumbnailFile = formData.get("thumbnail");

    let featuresJson = JSON.stringify([]);
    if (featuresStr) {
      const arr = featuresStr.split(",").map((item) => item.trim());
      featuresJson = JSON.stringify(arr);
    }

    const [oldData] = await pool.query("SELECT thumbnail FROM services WHERE id = ?", [id]);
    let imageUrl = oldData.length > 0 ? oldData[0].thumbnail : "";

    if (thumbnailFile && thumbnailFile.name) {
      const bytes = await thumbnailFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64Image = `data:${thumbnailFile.type};base64,${buffer.toString("base64")}`;

      const uploadResponse = await cloudinary.uploader.upload(base64Image, {
        folder: "services_swk",
      });
      imageUrl = uploadResponse.secure_url;
    }

    await pool.query(
      "UPDATE services SET title = ?, slug = ?, short_description = ?, description = ?, thumbnail = ?, features = ? WHERE id = ?",
      [title, slug, short_description, description, imageUrl, featuresJson, id]
    );

    return NextResponse.json({ message: "Layanan berhasil diperbarui" });
  } catch (error) {
    console.error("Gagal update services:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    // PERBAIKAN: Await params sebelum mengakses id (Untuk Next.js terbaru)
    const resolvedParams = await params;
    const id = resolvedParams.id;

    await pool.query("DELETE FROM services WHERE id = ?", [id]);
    return NextResponse.json({ message: "Layanan berhasil dihapus" });
  } catch (error) {
    console.error("Gagal menghapus services:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}