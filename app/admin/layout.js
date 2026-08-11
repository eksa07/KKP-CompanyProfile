import { cookies } from "next/headers";
import Link from "next/link";

export default async function AdminLayout({ children }) { 
  
  const cookieStore = await cookies(); 
  const sessionCookie = cookieStore.get("user_session");

  if (!sessionCookie) {
    return <section>{children}</section>;
  }

  const user = JSON.parse(sessionCookie.value);

  return (
    <section className="flex min-h-screen bg-gray-50 text-gray-900">
      
      {/* --- SIDEBAR KIRI --- */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-center tracking-wider uppercase">
            {user.role === "admin" ? "SWK ADMIN" : "SWK USER"}
          </h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          
          <Link href="/admin/portfolio" className="block p-3 rounded-lg hover:bg-gray-800 transition-colors">
            Data Proyek
          </Link>
          
          {/* =======================================
              Menu HERO (Dropdown tanpa useState) 
          ======================================= */}
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-gray-800 transition-colors list-none [&::-webkit-details-marker]:hidden">
              <span>Hero</span>
              {/* Ikon panah yang berputar otomatis saat di-klik */}
              <svg className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </summary>
            {/* Isi Dropdown (Agak menjorok ke dalam) */}
            <div className="pl-4 mt-1 space-y-1 border-l-2 border-gray-700 ml-3">
              {/* Tetap menggunakan /admin/hero sesuai request kamu */}
              <Link href="/admin/hero" className="block p-2 text-sm rounded-lg hover:bg-gray-700 transition-colors text-gray-300 hover:text-white">
                Hero Beranda
              </Link>
              <Link href="/admin/hero-portfolio" className="block p-2 text-sm rounded-lg hover:bg-gray-700 transition-colors text-gray-300 hover:text-white">
                Hero Portfolio
              </Link>
            </div>
          </details>

          {/* =======================================
              Menu ABOUT (Ditambahkan di bawah Hero) 
          ======================================= */}
          <Link href="/admin/about" className="block p-3 rounded-lg hover:bg-gray-800 transition-colors">
            About
          </Link>

          <Link href="/admin/services" className="block p-3 rounded-lg hover:bg-gray-800 transition-colors">
            Layanan Jasa
          </Link>
          <Link href="/admin/partners" className="block p-3 rounded-lg hover:bg-gray-800 transition-colors">
            Mitra / Partner
          </Link>
          
          {user.role === "admin" && (
            <div className="pt-4 mt-4 border-t border-gray-800">
              <Link href="/admin/users" className="block p-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-yellow-400 font-semibold transition-colors">
                Manage Users
              </Link>
            </div>
          )}
        </nav>

        {/* Info User di Bawah Sidebar */}
        <div className="p-4 bg-gray-950 text-sm">
          <p className="text-gray-400">Login sebagai:</p>
          <p className="font-bold text-white capitalize">{user.username}</p>
          <p className="text-xs text-green-400 font-mono mt-1 mb-2">Role: {user.role}</p>
        </div>
      </aside>

      {/* --- KONTEN UTAMA KANAN --- */}
      <main className="flex-1 overflow-y-auto w-full bg-white">
        {children}
      </main>

    </section>
  );
}