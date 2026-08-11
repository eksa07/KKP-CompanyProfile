"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function EditProjectPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [clientName, setClientName] = useState("");
  const [description, setDescription] = useState("");
  const [currentGallery, setCurrentGallery] = useState([]);
  
  // State untuk menampung file baru yang di-upload (bisa akumulasi dari beberapa kali klik)
  const [selectedFiles, setSelectedFiles] = useState([]);

  const router = useRouter();
  const params = useParams();
  const { id } = params;

  useEffect(() => {
    if (id) {
      fetch(`/api/projects/${id}`)
        .then((res) => res.json())
        .then((json) => {
          if (json.success) {
            const p = json.data;
            setTitle(p.title || "");
            setSlug(p.slug || "");
            setClientName(p.client_name || "");
            setDescription(p.description || "");
            
            try {
              const parsedGallery = p.gallery ? JSON.parse(p.gallery) : [p.thumbnail];
              setCurrentGallery(parsedGallery);
            } catch (e) {
              setCurrentGallery([p.thumbnail]);
            }
          } else {
            setError(json.error || "Gagal memuat data proyek.");
          }
        })
        .catch(() => setError("Terjadi kesalahan saat memuat data."))
        .finally(() => setFetching(false));
    }
  }, [id]);

  // Fungsi untuk mengakumulasi file baru tanpa menimpa file sebelumnya
  const handleFileChange = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prevFiles) => [...prevFiles, ...newFiles]);
    }
  };

  // Fungsi untuk menghapus salah satu file yang terlanjur dipilih
  const handleRemoveSelected = (indexToRemove) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Buat FormData secara manual agar file yang terakumulasi ikut terkirim semua
    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("client_name", clientName);
    formData.append("description", description);

    // Masukkan setiap file yang ada di state akumulasi ke FormData
    selectedFiles.forEach((file) => {
      formData.append("gallery", file);
    });

    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Gagal memperbarui proyek.");
      }

      router.push("/admin/portfolio");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-[#f4f7f9] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-medium animate-pulse">Memuat data proyek...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-blue-200 w-full">
      <div className="mx-auto w-full bg-white p-8 sm:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 border border-gray-100">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Edit Proyek</h1>
            <p className="text-sm text-gray-500 mt-2">Perbarui informasi dan dokumentasi portofolio proyek.</p>
          </div>
          <Link 
            href="/admin/portfolio" 
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 hover:text-gray-900 transition-all w-fit"
          >
            Kembali
          </Link>
        </div>

        {error && (
          <div className="mb-8 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700 border border-red-100">
            <span className="font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Judul Proyek <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Slug (URL-friendly) <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
            </div>

            <div className="lg:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Nama Klien</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Proyek <span className="text-red-500">*</span></label>
            <textarea
              rows="6"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all leading-relaxed"
            ></textarea>
          </div>

          {/* Bagian Galeri Foto */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 space-y-6">
            <h3 className="text-base font-bold text-gray-900 border-b border-gray-200 pb-3">Media & Dokumentasi (Multi-Upload Akumulasi)</h3>
            
            <div>
              <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Foto Galeri Saat Ini di Database</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {currentGallery.map((imgUrl, idx) => (
                  <div key={idx} className="relative aspect-video rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                    <Image src={imgUrl} alt={`Preview ${idx}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full pt-4">
              <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Tambah / Ganti Foto Baru (Bisa klik berkali-kali untuk menambah)</span>
              
              <label className="flex flex-col items-center justify-center w-full h-auto min-h-[9rem] border-2 border-dashed border-blue-300 rounded-xl cursor-pointer bg-blue-50/50 hover:bg-blue-50 transition-colors px-6 py-6 text-center">
                <svg className="w-8 h-8 text-blue-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-sm font-bold text-blue-600 hover:underline">Klik di sini untuk pilih foto (bisa dicicil satu-satu atau banyak sekaligus)</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {/* Daftar Foto Baru yang Berhasil Diakumulasi */}
              {selectedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Foto baru yang akan diunggah ({selectedFiles.length}):</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedFiles.map((file, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 shadow-sm">
                        <span className="truncate max-w-[150px]">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSelected(idx)}
                          className="text-red-500 hover:text-red-700 font-bold ml-1"
                          title="Hapus foto ini"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-8 border-t border-gray-100 flex justify-end gap-4">
            <Link 
              href="/admin/portfolio"
              className="px-8 py-4 rounded-xl text-sm font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors text-center"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="px-10 py-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all disabled:opacity-70"
            >
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}