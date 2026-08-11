import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react"; 
import pool from "@/lib/db";

export default async function Services() {
  // =======================================================================
  // AMBIL DATA DARI DATABASE (Tabel services)
  // =======================================================================
  let services = [];
  try {
    // BATASAN "LIMIT 2" SUDAH DIHAPUS! 
    // Sekarang akan mengambil SEMUA layanan dari database.
    const [rows] = await pool.query("SELECT * FROM services ORDER BY created_at ASC");
    services = rows;
  } catch (error) {
    console.error("Gagal mengambil data services:", error);
  }

  return (
    <section id="services" className="section bg-gray-50/50 py-24">
      <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ===========================
            Heading Section
        ============================ */}
        <div className="mb-16 flex w-full justify-center">
          <div className="flex max-w-3xl flex-col items-center text-center">
            <span className="mb-4 inline-block rounded-full border border-yellow-500/40 bg-yellow-500/10 px-5 py-2 text-sm font-bold tracking-wide text-yellow-600 uppercase">
              Layanan Fabrikasi Kami
            </span>

            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
              Solusi Fabrikasi untuk Berbagai Kebutuhan
            </h2>

            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              SWK Solution Work menyediakan layanan fabrikasi logam dan sub-kontraktor yang dikerjakan secara profesional dengan mengutamakan kualitas, ketelitian, dan kepuasan pelanggan.
            </p>
          </div>
        </div>

        {/* ===========================
            Services Cards Grid
        ============================ */}
        {/* PERBAIKAN GRID: Menjadi responsif untuk banyak kartu (1, 2, 3, atau 4 kolom tergantung ukuran layar) */}
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link 
              href={`/layanan/${service.slug}`} 
              key={service.id} 
              className="group"
            >
              <article className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:ring-yellow-500/50">
                
                {/* Bagian Atas: Gambar Thumbnail */}
                <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={service.thumbnail || "/placeholder-image.jpg"} 
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                {/* Bagian Bawah: Teks dan Detail */}
                <div className="flex flex-grow flex-col p-8">
                  <h3 className="mb-4 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-yellow-600">
                    {service.title}
                  </h3>

                  <p className="text-base leading-relaxed text-gray-600 line-clamp-3">
                    {service.short_description}
                  </p>

                  <div className="mt-auto pt-8">
                    <span className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-yellow-600 transition-colors hover:text-yellow-700">
                      Lihat Detail Layanan
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </span>
                  </div>
                </div>
                
              </article>
            </Link>
          ))}
        </div>

        {/* Jika belum ada data di database */}
        {services.length === 0 && (
          <div className="text-center text-gray-500">
            <p>Belum ada data layanan. Silakan tambahkan melalui Admin Panel.</p>
          </div>
        )}

      </div>
    </section>
  );
}