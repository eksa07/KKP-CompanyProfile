import Image from "next/image";
import Link from "next/link";
import pool from "@/lib/db";

export default async function Hero() {
  let heroData = null;
  
  try {
    const [rows] = await pool.query("SELECT * FROM hero_section LIMIT 1");
    if (rows.length > 0) {
      heroData = rows[0];
    }
  } catch (error) {
    console.error("Gagal mengambil data Hero dari database:", error);
  }

  const title = heroData?.title || "";
  const description = heroData?.description || "";
  const imageUrl = heroData?.image_url || "";
  let waLink = heroData?.wa_link || "";

  // Fitur Pintar: Auto-Format Nomor WA menjadi Link
  if (waLink && !waLink.startsWith("http")) {
    // Bersihkan spasi atau strip jika ada
    let cleanNumber = waLink.replace(/\D/g, ""); 
    // Ubah angka 0 di depan menjadi 62 (Kode Negara Indonesia)
    if (cleanNumber.startsWith("0")) {
      cleanNumber = "62" + cleanNumber.substring(1);
    }
    waLink = `https://wa.me/${cleanNumber}`;
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-gray-900"
    >
      {/* Gambar hanya akan muncul JIKA imageUrl dari database sudah ada (tidak kosong) */}
      {imageUrl && (
        <Image
          src={imageUrl}
          alt="Pengerjaan Proyek Fabrikasi SWK Solution Work"
          fill
          priority
          className="object-cover object-center"
        />
      )}

      {/* Overlay Gelap */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30"></div>

      {/* Content */}
      <div className="container-custom relative z-10 mt-16">
        <div className="max-w-5xl text-center lg:text-left">
          
          <span className="mb-4 inline-block rounded-full border border-yellow-500/50 bg-yellow-500/20 px-4 py-2 text-sm font-semibold tracking-wide text-yellow-400 backdrop-blur-sm">
            SWK Solution Work
          </span>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-7xl whitespace-pre-line">
            {title}
          </h1>

          <p className="mb-10 mx-auto max-w-3xl text-base leading-8 text-gray-300 md:text-lg lg:mx-0 whitespace-pre-line">
            {description}
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            
            {/* Tombol hanya dirender jika link WA sudah diisi di admin */}
            {waLink && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary border border-yellow-500 shadow-lg shadow-yellow-500/30 transition-transform hover:-translate-y-1 !text-black text-center flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                Hubungi Kami
              </a>
            )}

            <Link
              href="/portfolio"
              className="btn-secondary bg-white/5 backdrop-blur-sm transition-all hover:-translate-y-1 hover:!bg-white hover:!text-black !border-white !text-white text-center"
            >
              Lihat Portofolio
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}