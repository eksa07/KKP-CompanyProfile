"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react"; // Import icon dari Lucide

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  
  // State untuk Custom Notifikasi
  const [notification, setNotification] = useState("");
  const [error, setError] = useState("");
  
  // State untuk form
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState("");
  const [currentImage, setCurrentImage] = useState("");

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      setServices(data);
    } catch (err) {
      console.error("Gagal menarik data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    if (!editId) {
      setSlug(val.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, ""));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoadingSubmit(true);
    setError("");
    setNotification("");

    const formData = new FormData(e.currentTarget);
    if (editId) formData.append("id", editId);

    try {
      const url = editId ? `/api/services/${editId}` : "/api/services";
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method: method,
        body: formData,
      });

      if (res.ok) {
        setNotification(`Layanan berhasil ${editId ? "diperbarui" : "ditambahkan"}!`);
        setTimeout(() => setNotification(""), 4000); // Hilang otomatis dlm 4 detik
        
        setIsFormOpen(false);
        resetForm();
        fetchServices();
      } else {
        const errData = await res.json();
        setError(errData.error || "Terjadi kesalahan sistem.");
        setTimeout(() => setError(""), 4000);
      }
    } catch (err) {
      console.error(err);
      setError("Gagal menyimpan data.");
      setTimeout(() => setError(""), 4000);
    } finally {
      setLoadingSubmit(false);
    }
  };

  const handleEdit = (service) => {
    setEditId(service.id);
    setTitle(service.title);
    setSlug(service.slug);
    setShortDesc(service.short_description || "");
    setDescription(service.description || "");
    setCurrentImage(service.thumbnail || "");

    // PERBAIKAN: Parsing data JSON & Pembersih Ajaib
    let featString = "";
    try {
      if (typeof service.features === 'string') {
        const parsed = JSON.parse(service.features);
        featString = Array.isArray(parsed) ? parsed.join(", ") : service.features;
      } else if (Array.isArray(service.features)) {
        featString = service.features.join(", ");
      } else {
        featString = service.features || "";
      }
    } catch (error) {
      featString = service.features || "";
    }
    
    // Pembersihan ekstra: Hilangkan sisa kurung siku [ ] dan kutip " yang nyangkut
    if (typeof featString === 'string') {
      featString = featString.replace(/[\[\]"]/g, "");
    }
    
    setFeatures(featString);

    setIsFormOpen(true);
    // Scroll ke atas saat klik edit
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus layanan ini?")) return;
    
    setError("");
    setNotification("");

    try {
      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      if (res.ok) {
        setNotification("Layanan berhasil dihapus!");
        setTimeout(() => setNotification(""), 4000);
        fetchServices();
      } else {
        setError("Gagal menghapus layanan.");
        setTimeout(() => setError(""), 4000);
      }
    } catch (err) {
      console.error("Gagal menghapus:", err);
      setError("Terjadi kesalahan saat menghapus data.");
      setTimeout(() => setError(""), 4000);
    }
  };

  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setSlug("");
    setShortDesc("");
    setDescription("");
    setFeatures("");
    setCurrentImage("");
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] py-8 px-4 sm:px-6 lg:px-8 font-sans selection:bg-blue-200 w-full">
      <div className="mx-auto w-full max-w-6xl bg-white p-8 sm:p-10 rounded-[24px] shadow-xl shadow-gray-200/50 border border-gray-100">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Kelola Layanan (Services)</h1>
            <p className="text-sm text-gray-500 mt-2">Tambah, ubah, atau hapus daftar layanan fabrikasi.</p>
          </div>
          {!isFormOpen && (
            <button
              onClick={() => {
                resetForm();
                setIsFormOpen(true);
              }}
              className="rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-700 hover:shadow-blue-600/40"
            >
              + Tambah Layanan
            </button>
          )}
        </div>

        {/* Notifikasi Sukses / Error Custom */}
        {error && (
          <div className="mb-8 flex items-center gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700 border border-red-100 animate-in fade-in slide-in-from-top-2">
            <span className="font-medium">{error}</span>
          </div>
        )}
        {notification && (
          <div className="mb-8 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-700 border border-green-100 animate-in fade-in slide-in-from-top-2">
            <span className="font-medium">{notification}</span>
          </div>
        )}

        {/* FORM MODAL / SECTION */}
        {isFormOpen && (
          <div className="mb-12 rounded-2xl border border-gray-200 bg-gray-50/50 p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-extrabold text-gray-900 border-b border-gray-200 pb-4">
              {editId ? "Edit Data Layanan" : "Tambah Layanan Baru"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Judul Layanan <span className="text-red-500">*</span></label>
                  <input required type="text" name="title" value={title} onChange={handleTitleChange} className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" placeholder="Contoh: Fabrikasi Logam" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Slug (URL) <span className="text-red-500">*</span></label>
                  <input required type="text" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full rounded-xl bg-gray-100 border border-gray-200 px-4 py-3 text-sm text-gray-500 focus:outline-none" placeholder="otomatis-terisi" readOnly />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Singkat (Beranda) <span className="text-red-500">*</span></label>
                <textarea required name="short_description" value={shortDesc} onChange={(e) => setShortDesc(e.target.value)} rows="2" className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" placeholder="Tampil di kartu halaman utama..." />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Deskripsi Lengkap (Halaman Detail) <span className="text-red-500">*</span></label>
                <textarea required name="description" value={description} onChange={(e) => setDescription(e.target.value)} rows="4" className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" placeholder="Penjelasan lengkap tentang layanan ini..." />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Keunggulan (Pisahkan dengan koma)</label>
                <input type="text" name="features" value={features} onChange={(e) => setFeatures(e.target.value)} className="w-full rounded-xl bg-white border border-gray-200 px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all" placeholder="Kuat, Tahan Lama, Presisi Tinggi" />
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h3 className="text-base font-bold text-gray-900 mb-6 border-b border-gray-100 pb-3">Thumbnail Layanan</h3>
                <div className="flex flex-col lg:flex-row gap-10 items-start">
                  
                  {currentImage && (
                    <div className="shrink-0 w-full lg:w-64">
                      <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Gambar Saat Ini</span>
                      <div className="relative aspect-video w-full rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-50">
                        <Image src={currentImage} alt="Preview" fill className="object-cover" />
                      </div>
                    </div>
                  )}

                  <div className="flex-1 w-full">
                    <span className="block text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">{currentImage ? "Ubah Gambar" : "Upload Gambar Baru"}</span>
                    <label className="flex flex-col items-center justify-center w-full min-h-[10rem] border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 transition-colors px-6 py-6">
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <p className="text-sm text-gray-500 font-medium text-center">
                          <span className="text-blue-600 font-bold hover:underline">Klik untuk mengunggah</span> file gambar
                        </p>
                      </div>
                      <input type="file" name="thumbnail" accept="image/*" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 mt-6 cursor-pointer" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button type="button" onClick={() => setIsFormOpen(false)} className="rounded-xl bg-gray-100 px-6 py-3 font-bold text-gray-600 hover:bg-gray-200 transition-all">
                  Batal
                </button>
                <button type="submit" disabled={loadingSubmit} className="rounded-xl bg-blue-600 px-8 py-3 font-bold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 hover:shadow-blue-600/40 transition-all disabled:opacity-70">
                  {loadingSubmit ? "Menyimpan..." : "Simpan Layanan"}
                </button>
              </div>

            </form>
          </div>
        )}

        {/* TABEL */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-700 border-b border-gray-200">
              <tr>
                <th className="px-6 py-5">Thumbnail</th>
                <th className="px-6 py-5">Layanan</th>
                <th className="px-6 py-5">Slug</th>
                <th className="px-6 py-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500 animate-pulse">Memuat data...</td></tr>
              ) : services.length === 0 ? (
                <tr><td colSpan="4" className="px-6 py-12 text-center text-gray-500">Belum ada layanan terdaftar.</td></tr>
              ) : (
                services.map((service) => (
                  <tr key={service.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      {service.thumbnail ? (
                        <div className="relative h-12 w-20 overflow-hidden rounded-lg bg-gray-100 border border-gray-200">
                          <Image src={service.thumbnail} alt={service.title} fill className="object-cover" />
                        </div>
                      ) : <span className="text-xs text-gray-400">Kosong</span>}
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-900">{service.title}</td>
                    <td className="px-6 py-4 text-gray-500">{service.slug}</td>
                    <td className="px-6 py-4">
                      {/* Bagian Aksi Diganti Icon */}
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleEdit(service)} 
                          className="flex items-center justify-center p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-800 transition-colors"
                          title="Edit Layanan"
                        >
                          <Pencil size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(service.id)} 
                          className="flex items-center justify-center p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-800 transition-colors"
                          title="Hapus Layanan"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}