"use client";

import { useState, useEffect } from "react";

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // State untuk Notifikasi Kustom (Pengganti alert)
  const [notification, setNotification] = useState({ message: "", type: "" });

  // State untuk Modal Tambah Akun Baru
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [submitting, setSubmitting] = useState(false);

  // State untuk Modal Ganti Password Kustom
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedUsername, setSelectedUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);

  // State untuk Modal Konfirmasi Hapus Kustom
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [deleteUsername, setDeleteUsername] = useState("");
  const [deleteSubmitting, setDeleteSubmitting] = useState(false);

  // Fungsi untuk memunculkan notifikasi elegan
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: "", type: "" });
    }, 4000);
  };

  // Fungsi ambil data user
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/users");
      const json = await res.json();
      if (json.success) {
        setUsers(json.data);
      }
    } catch (error) {
      console.error("Gagal memuat data user:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- 1. AKSI: TAMBAH AKUN BARU ---
  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal membuat akun.");

      showNotification("Akun baru berhasil ditambahkan!", "success");
      setIsModalOpen(false);
      setUsername("");
      setPassword("");
      setRole("user");
      fetchUsers();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  // --- 2. AKSI: GANTI PASSWORD KUSTOM ---
  const openPasswordModal = (id, targetUsername) => {
    setSelectedUserId(id);
    setSelectedUsername(targetUsername);
    setNewPassword("");
    setIsPasswordModalOpen(true);
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setPasswordSubmitting(true);

    try {
      const res = await fetch("/api/users/update-password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: selectedUserId, newPassword }),
      });
      
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal mengubah password.");
      
      showNotification("Password berhasil diperbarui!", "success");
      setIsPasswordModalOpen(false);
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setPasswordSubmitting(false);
    }
  };

  // --- 3. AKSI: HAPUS AKUN KUSTOM ---
  const openDeleteModal = (id, targetUsername) => {
    setDeleteUserId(id);
    setDeleteUsername(targetUsername);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    setDeleteSubmitting(true);

    try {
      const res = await fetch(`/api/users/${deleteUserId}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Gagal menghapus user.");
      
      showNotification(`User "${deleteUsername}" berhasil dihapus.`, "success");
      setIsDeleteModalOpen(false);
      fetchUsers();
    } catch (error) {
      showNotification(error.message, "error");
    } finally {
      setDeleteSubmitting(false);
    }
  };

  return (
    <div>
      {/* --- NOTIFIKASI ELEGAN (PENGGANTI ALERT LOCALHOST) --- */}
      {notification.message && (
        <div className={`mb-4 p-4 rounded-xl text-sm font-semibold shadow-md flex items-center justify-between transition-all duration-300 ${
          notification.type === "error" ? "bg-red-100 text-red-800 border border-red-200" : "bg-green-100 text-green-800 border border-green-200"
        }`}>
          <span>{notification.message}</span>
          <button onClick={() => setNotification({ message: "", type: "" })} className="text-gray-500 hover:text-gray-800 font-bold ml-4">×</button>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Users</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer shadow-sm"
        >
          + Tambah Akun Baru
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-100">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-gray-700">Username</th>
              <th className="px-6 py-4 font-semibold text-gray-700">Role</th>
              <th className="px-6 py-4 font-semibold text-gray-700 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-400">Memuat data pengguna...</td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-400">Belum ada data pengguna.</td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-800 font-medium">{user.username}</td>
                  <td className="px-6 py-4">
                    <span 
                      className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider
                        ${user.role === 'admin' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-green-100 text-green-800'}`
                      }
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-3">
                      
                      {/* Tombol Kunci (Ganti Password) - Warna Kuning */}
                      <button 
                        onClick={() => openPasswordModal(user.id, user.username)}
                        title="Ganti Password"
                        className="p-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-600 rounded-lg transition-colors cursor-pointer shadow-sm"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                      </button>

                      {/* Tombol Tong Sampah (Hapus) - Warna Merah */}
                      <button 
                        onClick={() => openDeleteModal(user.id, user.username)}
                        disabled={user.role === 'admin'}
                        title={user.role === 'admin' ? "Admin Utama Tidak Bisa Dihapus" : "Hapus Akun"}
                        className={`p-2 rounded-lg transition-colors shadow-sm
                          ${user.role === 'admin' 
                            ? 'bg-gray-100 text-gray-300 cursor-not-allowed' 
                            : 'bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer'}`
                        }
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

      {/* --- MODAL TAMBAH AKUN BARU --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Tambah Akun Baru</h2>
            
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Username</label>
                <input 
                  type="text" 
                  value={username} 
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Masukkan username..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Role / Hak Akses</label>
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="user">User (Terbatas)</option>
                  <option value="admin">Admin (Full Akses)</option>
                </select>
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
                  {submitting ? "Menyimpan..." : "Simpan Akun"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL GANTI PASSWORD KUSTOM --- */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Ganti Password</h2>
            <p className="text-sm text-gray-500 mb-4">User: <span className="font-semibold text-gray-800">{selectedUsername}</span></p>
            
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Password Baru</label>
                <input 
                  type="password" 
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Masukkan password baru..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                  type="button" 
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  disabled={passwordSubmitting}
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {passwordSubmitting ? "Menyimpan..." : "Perbarui Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL KONFIRMASI HAPUS KUSTOM --- */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Konfirmasi Hapus</h2>
            <p className="text-gray-600 mb-6 text-sm">
              Apakah kamu yakin ingin menghapus user <span className="font-semibold text-gray-900">"{deleteUsername}"</span>? Tindakan ini tidak dapat dibatalkan.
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