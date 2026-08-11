import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import pool from "@/lib/db"; // Menggunakan koneksi database MySQL

// 1. Ambil slug langsung dari database MySQL
export async function generateStaticParams() {
  try {
    const [rows] = await pool.query("SELECT slug FROM services");
    return rows.map((row) => ({
      slug: row.slug,
    }));
  } catch (error) {
    console.error("Gagal generate static params services:", error);
    return [];
  }
}

// 2. Metadata dinamis dari database
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  
  try {
    const [rows] = await pool.query("SELECT title, short_description FROM services WHERE slug = ?", [resolvedParams.slug]);
    
    if (rows.length === 0) return {};
    
    return {
      title: `${rows[0].title} | Layanan Jasa`,
      description: rows[0].short_description,
    };
  } catch (error) {
    return { title: "Layanan Jasa" };
  }
}

// 3. Komponen Utama mengambil data dari database
export default async function ServiceDetailPage({ params }) {
  const resolvedParams = await params;
  
  // Ambil data layanan spesifik berdasarkan slug
  let service = null;
  try {
    const [rows] = await pool.query("SELECT * FROM services WHERE slug = ?", [resolvedParams.slug]);
    if (rows.length > 0) {
      service = rows[0];
    }
  } catch (error) {
    console.error("Gagal mengambil detail layanan:", error);
  }

  if (!service) {
    notFound();
  }

  // Parse fitur dari JSON string MySQL menjadi Array
  let parsedFeatures = [];
  try {
    if (service.features) {
      parsedFeatures = typeof service.features === 'string' ? JSON.parse(service.features) : service.features;
    }
  } catch (error) {
    console.error("Gagal parse features:", error);
  }

  // =======================================================================
  // AMBIL NOMOR WA DARI DATABASE (Tabel hero_section)
  // =======================================================================
  let waNumber = "6283899737128"; // Nomor fallback default
  
  try {
    const [heroRows] = await pool.query("SELECT wa_link FROM hero_section LIMIT 1");
    if (heroRows.length > 0 && heroRows[0].wa_link) {
      let rawWa = heroRows[0].wa_link;
      let cleanNumber = rawWa.replace(/\D/g, ""); 
      if (cleanNumber.startsWith("0")) {
        cleanNumber = "62" + cleanNumber.substring(1);
      }
      if (cleanNumber) {
        waNumber = cleanNumber;
      }
    }
  } catch (error) {
    console.error("Gagal mengambil data WA:", error);
  }

  const waMessage = encodeURIComponent(
    `Halo, saya tertarik dengan layanan "${service.title}". Bisa minta info lebih lanjut?`
  );
  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col text-gray-800">
      <Navbar />

      <main className="flex-grow container mx-auto max-w-6xl px-4 py-12 pt-32 lg:pt-36">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-10 border-b border-gray-100 pb-4">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-blue-600 transition-colors">Beranda</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#services" className="hover:text-blue-600 transition-colors">Layanan Jasa</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-gray-900" aria-current="page">
              {service.title}
            </li>
          </ol>
        </nav>

        {/* Gambar & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* Gambar Utama (Dari Cloudinary/Database) */}
          <div className="relative w-full h-[300px] sm:h-[380px] md:h-[450px] rounded-xl overflow-hidden bg-gray-50 border border-gray-200">
            <Image
              src={service.thumbnail || "/placeholder-image.jpg"}
              alt={service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Detail & CTA */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4">
              {service.title}
            </h1>

            {/* Pakai underscore sesuai nama kolom di database MySQL */}
            <p className="text-lg text-gray-600 mb-8 pb-8 border-b border-gray-200 leading-relaxed">
              {service.short_description} 
            </p>

            {parsedFeatures.length > 0 && (
              <div className="mb-8">
                <h2 className="text-base font-bold text-gray-900 mb-4 uppercase tracking-wider">
                  Keunggulan Layanan
                </h2>
                <ul className="space-y-3">
                  {parsedFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-4">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full md:w-auto bg-[#25D366] hover:bg-[#1EBE57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1EBE57] text-white font-bold py-3.5 px-8 rounded-lg transition-colors shadow-sm"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Tanyakan Layanan Ini
              </a>
            </div>
          </div>
        </div>

        {/* Deskripsi Lengkap */}
        <div className="border-t border-gray-200 pt-12">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Deskripsi Lengkap</h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {service.description}
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}