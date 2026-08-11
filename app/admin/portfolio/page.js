"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const json = await res.json();
      if (json.success) {
        setProjects(json.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data proyek:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id, title) => {
    if (!confirm(`Apakah kamu yakin ingin menghapus proyek "${title}"?`)) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menghapus proyek.");
      fetchProjects();
    } catch (error) {
      alert(error.message);
    }
  };

  // --- FUNGSI LOGOUT MVP ---
  const handleLogout = () => {
    document.cookie = "user_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/admin/login";
  };

  const filteredProjects = projects.filter(project => 
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (project.client_name && project.client_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#f4f7f9] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-100 via-gray-50 to-[#f4f7f9] font-sans">
      
      {/* Top Navbar / Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo1.png" 
              alt="SWK Logo" 
              className="w-32 sm:w-36 h-auto object-contain shrink-0"
            />
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link 
              href="/admin/portfolio/create" 
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#2d5aa8] hover:bg-[#20407a] text-white px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-[13px] sm:text-sm transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">Tambah Proyek</span>
              <span className="inline sm:hidden">Tambah</span>
            </Link>
            
            {/* --- TOMBOL KELUAR --- */}
            <button 
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-[13px] sm:text-sm transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        
        {/* Judul Halaman */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Data Proyek</h1>
          <p className="text-gray-500 mt-1 font-medium text-sm sm:text-base">Kelola data portofolio SWK Solution Work</p>
        </div>

        {/* Card Tabel */}
        <div className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-5 sm:p-6 overflow-hidden">
          
          {/* Toolbar (Search & Pagination) */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            
            <div className="w-full sm:w-80">
              <input 
                type="text" 
                placeholder="Cari proyek atau klien..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-blue-500 focus:border-blue-500 block px-4 py-2.5 transition-colors outline-none"
              />
            </div>
            
            <div className="flex gap-2 w-full sm:w-auto justify-end">
              <button className="p-2.5 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 cursor-not-allowed">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              </button>
              <button className="p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>

          {/* Tabel Data */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap sm:whitespace-normal">
              <thead className="bg-gray-50/50 text-gray-600 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-4 font-bold cursor-pointer hover:text-gray-900">Nama Proyek</th>
                  <th className="px-4 py-4 font-bold">Klien</th>
                  <th className="px-4 py-4 font-bold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-gray-400 font-medium">Memuat data proyek...</td>
                  </tr>
                ) : filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-gray-400 font-medium">Belum ada proyek yang sesuai.</td>
                  </tr>
                ) : (
                  filteredProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-4 py-4 font-semibold text-gray-900">{project.title}</td>
                      <td className="px-4 py-4 text-gray-600">{project.client_name || "-"}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-3 text-gray-400">
                          <Link href={`/admin/portfolio/edit/${project.id}`} className="hover:text-blue-600 transition-colors" title="Edit">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                          </Link>
                          <span className="text-gray-200">|</span>
                          <button onClick={() => handleDelete(project.id, project.title)} className="hover:text-red-500 transition-colors" title="Hapus">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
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
      </main>

    </div>
  );
}