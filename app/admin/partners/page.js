"use client";

import { useState, useEffect } from "react";

export default function PartnersPage() {
  const [mitraList, setMitraList] = useState([]);
  const [loading, setLoading] = useState(true);

  // State Notifikasi Kustom
  const [notification, setNotification] = useState({ message: "", type: "" });

  // State Modal Tambah Mitra
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // State Modal Hapus Kustom
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState("");
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: "", type: "" });
    }, 4000);
  };

  const fetchMitra = async () => {
    try {
      const res = await fetch("/api/partners");
      const json = await res.json();
      if (json.success) {
        setMitraList(json.data);
      }
    } catch (error) {
      console.error("Gagal memuat data partner:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMitra();
  }, []);

  const handleCreateMitra = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, logo_url: logoUrl }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menambah partner.");

      showNotification("Partner baru berhasil ditambahkan!", "success");
      setIsModalOpen(false);
      setName("");
      setLogoUrl("");
      fetchMitra();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const openDeleteModal = (id, partnerName) => {
    setDeleteId(id);
    setDeleteName(partnerName);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    setDeleteSubmitting(true);

    try {
      const res = await fetch(`/api/partners/${deleteId}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menghapus partner.");

      showNotification(`Partner "${deleteName}" berhasil dihapus.`, "success");
      setIsDeleteModalOpen(false);
      fetchMitra();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setDeleteSubmitting(false);
    }
  };

  return (
    <div>
      {/* Notifikasi Elegan */}
      {notification.message && (
        <div className={`mb-4 p-4 rounded-xl text-sm font-semibold shadow-md flex items-center justify-between transition-all duration-300 ${
          notification.type === "error" ? "bg-red-100 text-red-800 border border-red-200" : "bg-green-100 text-green-800 border border-green-200"
        }`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification({ message: "", type: "" })} className="text-gray-500 hover:text-gray-800 font-bold ml-4">×</button>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Mitra / Partner</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola daftar perusahaan atau partner yang bekerja sama.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-medium transition-colors cursor-pointer shadow-sm flex items-center gap-2"
        >
          <span>+ Tambah Mitra Baru</span>
        </button>
      </div>

      {/* Tabel Data Partner */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">Logo</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Nama Mitra</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-400">Memuat data partner...</td>
              </tr>
            ) : mitraList.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-400">Belum ada data partner terdaftar.</td>
              </tr>
            ) : (
              mitraList.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="w-16 h-12 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden p-1">
                      {item.logo_url ? (
                        <img src={item.logo_url} alt={item.name} className="max-h-full max-w-full object-contain" />
                      ) : (
                        <span className="text-xs text-gray-400">No Logo</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-800 font-semibold">{item.name}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button 
                        onClick={() => openDeleteModal(item.id, item.name)}
                        title="Hapus Partner"
                        className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors cursor-pointer shadow-sm"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Tambah Mitra */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Tambah Partner Baru</h2>
            
            <form onSubmit={handleCreateMitra} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nama Mitra / Perusahaan</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: PT. Solusi Digital..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">URL Logo (Link Gambar)</label>
                <input 
                  type="url" 
                  value={logoUrl} 
                  onChange={(e) => setLogoUrl(e.target.value)}
                  placeholder="https://example.com/logo.png"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? "Menyimpan..." : "Simpan Partner"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Konfirmasi Hapus</h2>
            <p className="text-gray-600 mb-6 text-sm">
              Yakin ingin menghapus partner <span className="font-semibold text-gray-900">"{deleteName}"</span> dari daftar?
            </p>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button 
                type="button" 
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button 
                type="button" 
                onClick={handleConfirmDelete}
                disabled={deleteSubmitting}
                className="px-5 py-2 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                {deleteSubmitting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}