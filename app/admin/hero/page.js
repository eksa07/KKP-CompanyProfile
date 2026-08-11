"use client";

import { useState, useEffect } from "react";

export default function HeroAdminPage() {
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [notification, setNotification] = useState("");

  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [waLink, setWaLink] = useState("");
  const [currentImage, setCurrentImage] = useState("");

  const fetchHeroData = async () => {
    setFetching(true);
    try {
      const res = await fetch(`/api/hero/beranda`);
      if (res.ok) {
        const data = await res.json();
        setId(data.id || "");
        setTitle(data.title || "");
        setDescription(data.description || "");
        setWaLink(data.wa_link || "");
        setCurrentImage(data.image_url || "");
      } else {
        const errData = await res.json();
        setError(errData.error || "Gagal memuat data Hero.");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat memuat data.");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchHeroData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotification("");

    const formData = new FormData(e.currentTarget);
    formData.append("id", id); // Tambahkan ID agar backend tahu baris mana yang diupdate

    try {
      const res = await fetch(`/api/hero/beranda`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Gagal memperbarui Teks Beranda.");
      }

      setNotification("Teks Beranda berhasil diperbarui!");
      setTimeout(() => setNotification(""), 4000);
      
      // Refresh data agar gambar terbaru langsung muncul
      fetchHeroData();
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
        <p className="text-gray-500 font-medium animate-pulse">Memuat data beranda...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-blue-200 w-full">
      <div className="mx-auto w-full max-w-5xl bg-white p-8 sm:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 border border-gray-100">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Kelola Teks Hero Beranda</h1>
            <p className="text-sm text-gray-500 mt-2">Perbarui judul, deskripsi, gambar latar, dan link WhatsApp untuk halaman utama.</p>
          </div>
        </div>

        {/* Error & Notif Alert */}
        {error && (
          <div className="mb-8 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700 border border-red-100">
            <span className="font-medium">{error}</span>
          </div>
        )}
        {notification && (
          <div className="mb-8 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700 border border-green-100">
            <span className="font-medium">{notification}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Grid Layout untuk Input Pendek */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Judul Utama <span className="text-red-500">*</span></label>
              <textarea
                name="title"
                rows="2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                placeholder="Solusi Fabrikasi Berkualitas..."
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Link WhatsApp</label>
              <input
                type="text"
                name="wa_link"
                value={waLink}
                onChange={(e) => setWaLink(e.target.value)}
                className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
                placeholder="https://wa.me/628..."
              />
            </div>
          </div>

          {/* Deskripsi Full Width */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Lengkap <span className="text-red-500">*</span></label>
            <textarea
              name="description"
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full rounded-xl bg-gray-50 border border-gray-200 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all leading-relaxed"
              placeholder="SWK Solution Work menyediakan berbagai layanan..."
            ></textarea>
          </div>

          {/* Bagian Upload Gambar (Desain Sama Persis) */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <h3 className="text-base font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">Gambar Latar (Hero Background)</h3>
            
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* Preview Gambar Lama */}
              {currentImage && (
                <div className="shrink-0 w-full lg:w-72">
                  <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Gambar Saat Ini</span>
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden border-2 border-gray-200 bg-white shadow-sm group">
                    <img 
                      src={currentImage} 
                      alt="Hero saat ini" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                </div>
              )}

              {/* Input File Baru */}
              <div className="flex-1 w-full">
                <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Perbarui Gambar</span>
                <label className="flex flex-col items-center justify-center w-full h-auto min-h-[10rem] border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-white hover:bg-gray-50 transition-colors px-6 py-8">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-base text-gray-500 font-medium text-center">
                      <span className="text-blue-600 font-bold hover:underline">Klik untuk mengunggah</span> gambar baru
                    </p>
                    <p className="text-sm text-gray-400 text-center">Biarkan kosong jika tidak ingin mengubah (WEBP, PNG, JPG)</p>
                  </div>
                  <input
                    type="file"
                    name="image_url" // PERBAIKAN: Diubah jadi image_url
                    accept="image/*"
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mt-6 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-8 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Menyimpan...
                </>
              ) : (
                "Simpan Perubahan"
              )}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}