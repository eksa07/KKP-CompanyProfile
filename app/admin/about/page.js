"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Save } from "lucide-react";

export default function AdminAboutPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [notification, setNotification] = useState("");
  const [error, setError] = useState("");
  
  // State form fields
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [highlightTitle, setHighlightTitle] = useState("");
  const [description, setDescription] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [features, setFeatures] = useState("");
  const [stat1Number, setStat1Number] = useState("");
  const [stat1Text, setStat1Text] = useState("");
  const [stat2Number, setStat2Number] = useState("");
  const [stat2Text, setStat2Text] = useState("");
  const [currentImage, setCurrentImage] = useState("");

  const fetchAboutData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/about");
      if (res.ok) {
        const data = await res.json();
        setId(data.id);
        setTitle(data.title || "");
        setHighlightTitle(data.highlight_title || "");
        setDescription(data.description || "");
        setExperienceYears(data.experience_years || "");
        setStat1Number(data.stat1_number || "");
        setStat1Text(data.stat1_text || "");
        setStat2Number(data.stat2_number || "");
        setStat2Text(data.stat2_text || "");
        setCurrentImage(data.image_url || "");

        // Parsing JSON fitur menjadi teks berkoma & hapus bracket kalau nyangkut
        let featString = "";
        try {
          if (typeof data.features === 'string') {
            const parsed = JSON.parse(data.features);
            featString = Array.isArray(parsed) ? parsed.join(", ") : data.features;
          } else if (Array.isArray(data.features)) {
            featString = data.features.join(", ");
          } else {
            featString = data.features || "";
          }
        } catch (e) {
          featString = data.features || "";
        }
        
        if (typeof featString === 'string') {
          featString = featString.replace(/[\[\]"]/g, "");
        }
        
        setFeatures(featString);
      }
    } catch (err) {
      console.error("Gagal menarik data about:", err);
      setError("Gagal menarik data dari server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAboutData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingSubmit(true);
    setError("");
    setNotification("");

    const formData = new FormData(e.currentTarget);
    formData.append("id", id); // Kirim ID juga

    try {
      const res = await fetch("/api/about", {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        setNotification("Data About berhasil diperbarui!");
        setTimeout(() => setNotification(""), 4000);
        fetchAboutData(); // Refresh gambar dan teks ke versi terbaru
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const errData = await res.json();
        setError(errData.error || "Gagal menyimpan perubahan.");
        setTimeout(() => setError(""), 4000);
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan sistem.");
      setTimeout(() => setError(""), 4000);
    } finally {
      setLoadingSubmit(false);
    }
  };

  if (isLoading) {
    return <div className="p-10 text-center text-gray-500 font-bold animate-pulse">Memuat data About...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9] py-8 px-4 sm:px-6 lg:px-8 font-sans w-full">
      <div className="mx-auto w-full max-w-5xl bg-white p-8 sm:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 border border-gray-100">
        
        <div className="mb-8 pb-6 border-b border-gray-100">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Kelola Tentang Kami (About)</h1>
          <p className="text-sm text-gray-500 mt-2">Ubah teks, gambar, dan statistik yang akan tampil di halaman Beranda.</p>
        </div>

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
          
          {/* BAGIAN TEKS UTAMA */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-3">Teks & Deskripsi</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Teks Judul Utama (Hitam)</label>
                <input required type="text" name="title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Teks Judul Sorotan (Kuning)</label>
                <input required type="text" name="highlight_title" value={highlightTitle} onChange={(e) => setHighlightTitle(e.target.value)} className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Paragraf</label>
              <textarea required name="description" value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Daftar Keunggulan (Pisahkan dengan Koma)</label>
              <textarea required name="features" value={features} onChange={(e) => setFeatures(e.target.value)} rows="3" placeholder="Pengerjaan cepat, Material kuat, Bergaransi" className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" />
              <p className="text-xs text-gray-500 mt-2">*Teks ini akan otomatis diubah menjadi icon checklist (centang) ke bawah.</p>
            </div>
          </div>

          {/* BAGIAN STATISTIK */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-3">Statistik Pencapaian</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <label className="block text-sm font-bold text-blue-600 mb-3 uppercase tracking-wider text-center">Tahun Pengalaman</label>
                <input type="text" name="experience_years" value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-2 text-center font-bold text-xl focus:border-blue-500 transition-all" placeholder="Misal: 15+" />
              </div>

              <div className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <label className="block text-sm font-bold text-blue-600 mb-3 uppercase tracking-wider text-center">Statistik Kiri</label>
                <div className="space-y-3">
                  <input type="text" name="stat1_number" value={stat1Number} onChange={(e) => setStat1Number(e.target.value)} className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-2 text-center font-bold text-xl focus:border-blue-500 transition-all" placeholder="Angka (700+)" />
                  <input type="text" name="stat1_text" value={stat1Text} onChange={(e) => setStat1Text(e.target.value)} className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-2 text-center text-sm focus:border-blue-500 transition-all" placeholder="Label (Proyek Selesai)" />
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <label className="block text-sm font-bold text-blue-600 mb-3 uppercase tracking-wider text-center">Statistik Kanan</label>
                <div className="space-y-3">
                  <input type="text" name="stat2_number" value={stat2Number} onChange={(e) => setStat2Number(e.target.value)} className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-2 text-center font-bold text-xl focus:border-blue-500 transition-all" placeholder="Angka (100%)" />
                  <input type="text" name="stat2_text" value={stat2Text} onChange={(e) => setStat2Text(e.target.value)} className="w-full rounded-lg bg-gray-50 border border-gray-200 px-4 py-2 text-center text-sm focus:border-blue-500 transition-all" placeholder="Label (Kepuasan Klien)" />
                </div>
              </div>
            </div>
          </div>

          {/* BAGIAN GAMBAR UTAMA */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-200 pb-3">Foto Dokumentasi (Workshop/Tim)</h3>
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              
              {currentImage && (
                <div className="shrink-0 w-full lg:w-72">
                  <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Gambar Saat Ini</span>
                  <div className="relative h-64 w-full rounded-xl overflow-hidden border-2 border-gray-200 bg-white shadow-sm">
                    <Image src={currentImage} alt="Preview About" fill className="object-cover" />
                  </div>
                </div>
              )}

              <div className="flex-1 w-full">
                <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">{currentImage ? "Ubah Gambar" : "Upload Gambar Baru"}</span>
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:bg-white transition-colors px-6 py-6 bg-gray-50/50">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                    <p className="text-sm text-gray-500 font-medium text-center">
                      <span className="text-blue-600 font-bold hover:underline">Klik untuk upload</span> gambar dari komputer
                    </p>
                  </div>
                  <input type="file" name="image_url" accept="image/*" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mt-6 cursor-pointer mx-auto text-center" />
                </label>
              </div>
            </div>
          </div>

          {/* TOMBOL SIMPAN */}
          <div className="flex justify-end pt-6">
            <button 
              type="submit" 
              disabled={loadingSubmit} 
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-10 py-4 font-bold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:shadow-blue-600/40 transition-all disabled:opacity-70 text-lg"
            >
              <Save size={20} />
              {loadingSubmit ? "Menyimpan Data..." : "Simpan Perubahan"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}