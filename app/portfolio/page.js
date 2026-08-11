import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import Partner from "@/components/partner";
import Link from "next/link";
import Image from "next/image"; // Ditambahkan untuk performa gambar yang lebih baik
import { ArrowRight } from "lucide-react"; // Ditambahkan untuk icon panah
import pool from "@/lib/db"; 

// 1. IMPORT KOMPONEN SERVICES YANG BARU (DINAMIS)
import Services from "@/components/services"; 

// Fungsi fetch data proyek (LANGSUNG KE DATABASE)
async function getProjects() {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, slug, client_name, description, thumbnail, created_at FROM projects ORDER BY created_at DESC"
    );
    return rows;
  } catch (error) {
    console.error("Gagal memuat projects:", error);
    return []; 
  }
}

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PortfolioHero />

      <div className="py-12 lg:py-16">
        <Partner />
      </div>

      {/* =========================================
          BAGIAN 1: LAYANAN JASA (DINAMIS DARI DATABASE)
      ========================================= */}
      <Services />

      <main className="container-custom mx-auto max-w-7xl px-4 pb-24 pt-12 lg:pt-16">
        
        <hr className="mb-16 border-gray-200" />

        {/* =========================================
            BAGIAN 2: HASIL PROYEK (DESAIN BARU)
        ========================================= */}
        <section>
          {/* Heading Sentris ala Services */}
          <div className="mb-12 flex w-full justify-center">
            <div className="flex max-w-3xl flex-col items-center text-center">
              
              {/* WARNA KUNING & TEKS "PORTOFOLIO" SUDAH DISESUAIKAN DI SINI */}
              <span className="mb-4 inline-block rounded-full border border-yellow-500/40 bg-yellow-500/10 px-5 py-2 text-sm font-bold tracking-wide text-yellow-600 uppercase">
                Portofolio Proyek
              </span>
              
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
                Proyek Terbaru Kami
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
                Bukti dedikasi dan kualitas kami pada setiap pengerjaan fabrikasi untuk klien.
              </p>
            </div>
          </div>
          
          {/* Container Grid Sentris (Sama dengan Services) */}
          <div className="flex w-full justify-center">
            <div className="grid w-full max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.length > 0 ? (
                projects.map((project) => (
                  <Link 
                    href={`/portfolio/${project.slug}`} 
                    key={project.id} 
                    className="group block w-full h-full"
                  >
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200/60 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:ring-yellow-500/50">
                      
                      {/* Bagian Atas: Gambar Thumbnail */}
                      <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                        <Image
                          src={project.thumbnail || "/placeholder-image.jpg"} 
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>

                      {/* Bagian Bawah: Teks dan Detail */}
                      <div className="flex flex-grow flex-col p-6">
                        <h3 className="mb-2 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-yellow-600">
                          {project.title}
                        </h3>

                        {project.client_name && (
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-600">
                            Klien: {project.client_name}
                          </p>
                        )}

                        <p className="text-sm leading-relaxed text-gray-600 line-clamp-2">
                          {project.description}
                        </p>

                        <div className="mt-auto pt-5">
                          <span className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-yellow-600 transition-colors hover:text-yellow-700">
                            Lihat Detail Proyek
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                          </span>
                        </div>
                      </div>
                      
                    </article>
                  </Link>
                ))
              ) : (
                <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg border border-dashed">
                  <p className="text-gray-500">Belum ada dokumentasi proyek terbaru.</p>
                </div>
              )}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}