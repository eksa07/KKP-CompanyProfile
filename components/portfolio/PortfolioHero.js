import Image from "next/image";
import { ChevronDown } from "lucide-react";
import pool from "@/lib/db"; // Pastikan path ini sesuai dengan konfigurasi database kamu

export default async function PortfolioHero() {
  // 1. Data Default (Sebagai cadangan kalau database kosong atau gagal load)
  let heroData = {
    title: "Hasil Pekerjaan & Produk Berkualitas",
    description: "Menampilkan berbagai proyek fabrikasi stainless steel dan produk unggulan yang telah kami selesaikan sebagai bukti komitmen terhadap kualitas, presisi, dan kepuasan pelanggan.",
    image_url: "/images/heropor.png",
  };

  // 2. Tarik Data dari Database
  try {
    const [rows] = await pool.query("SELECT * FROM hero_portfolio LIMIT 1");
    if (rows.length > 0) {
      const dbData = rows[0];
      heroData.title = dbData.title || heroData.title;
      heroData.description = dbData.description || heroData.description;
      heroData.image_url = dbData.image_url || heroData.image_url;
    }
  } catch (error) {
    console.error("Gagal mengambil data Hero Portfolio:", error);
  }

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      {/* Background */}
      <Image
        src={heroData.image_url}
        alt="Portfolio SWK Solution Work"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70" />

      {/* Content */}
      <div className="container-custom relative z-10 flex flex-col items-center text-center px-6">

        {/* Label */}
        <div className="mb-6 flex items-center gap-4">
          <span className="h-px w-10 bg-[var(--color-gold)]"></span>

          <span className="text-xs font-semibold uppercase tracking-[0.45em] text-[var(--color-gold)]">
            Portfolio Kami
          </span>

          <span className="h-px w-10 bg-[var(--color-gold)]"></span>
        </div>

        {/* Heading */}
        <h1 className="max-w-5xl text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-7xl">
          {heroData.title}
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-3xl text-base leading-8 text-gray-300 md:text-lg">
          {heroData.description}
        </p>

        {/* Scroll */}
        <div className="mt-16 flex flex-col items-center">
          <span className="mb-2 text-xs uppercase tracking-[0.3em] text-gray-300">
            Scroll
          </span>

          <ChevronDown
            size={28}
            className="animate-bounce text-[var(--color-gold)]"
          />
        </div>

      </div>
    </section>
  );
}