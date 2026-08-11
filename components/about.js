import Image from "next/image";
import { CheckCircle } from "lucide-react";
import pool from "@/lib/db";

export default async function About() {
  // 1. Siapkan data default (jika database kosong/gagal fetch)
  let aboutData = {
    title: "Membangun Kepercayaan Melalui",
    highlight_title: "Hasil Fabrikasi Berkualitas",
    description: "SWK Solution Work merupakan penyedia jasa fabrikasi yang berkomitmen menghadirkan produk dan layanan dengan kualitas terbaik. Kami melayani berbagai kebutuhan fabrikasi mulai dari kanopi, railing, pagar, tangga, hingga pekerjaan custom sesuai kebutuhan pelanggan dengan mengutamakan kualitas, ketelitian, serta ketepatan waktu.",
    image_url: "/images/about.jpg",
    experience_years: "15+",
    stat1_number: "700+",
    stat1_text: "Proyek Selesai",
    stat2_number: "100%",
    stat2_text: "Kepuasan Klien"
  };

  let featuresList = [
    "Material berkualitas untuk hasil yang tahan lama.",
    "Pengerjaan profesional dengan standar yang konsisten.",
    "Ketepatan waktu sesuai target proyek.",
    "Melayani kebutuhan fabrikasi untuk rumah, bisnis, dan industri.",
  ];

  // 2. Tarik data dari MySQL
  try {
    const [rows] = await pool.query("SELECT * FROM about_section LIMIT 1");
    if (rows.length > 0) {
      const db = rows[0];
      aboutData = {
        title: db.title || aboutData.title,
        highlight_title: db.highlight_title || aboutData.highlight_title,
        description: db.description || aboutData.description,
        image_url: db.image_url || aboutData.image_url, // Akan pakai fallback jika kosong
        experience_years: db.experience_years || aboutData.experience_years,
        stat1_number: db.stat1_number || aboutData.stat1_number,
        stat1_text: db.stat1_text || aboutData.stat1_text,
        stat2_number: db.stat2_number || aboutData.stat2_number,
        stat2_text: db.stat2_text || aboutData.stat2_text,
      };

      // Parse JSON untuk fitur keunggulan
      if (db.features) {
        try {
          const parsed = typeof db.features === 'string' ? JSON.parse(db.features) : db.features;
          if (Array.isArray(parsed) && parsed.length > 0) {
            featuresList = parsed;
          }
        } catch (e) {
          console.error("Gagal parse features JSON di About:", e);
        }
      }
    }
  } catch (error) {
    console.error("Gagal mengambil data About:", error);
  }

  return (
    <section
      id="about"
      className="section bg-[var(--section)] py-24"
    >
      <div className="container-custom">
        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* ===========================
              Image & Floating Card
          ============================ */}
          <div className="relative">
            <div className="overflow-hidden rounded-[20px] shadow-2xl">
              <Image
                src={aboutData.image_url}
                alt="Workshop SWK Solution Work"
                width={700}
                height={700}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
                priority={false}
              />
            </div>

            {/* Floating Card Statistik Pengalaman */}
            <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-white p-6 shadow-xl lg:block border border-gray-100">
              <h3 className="text-4xl font-black text-[var(--primary)]">
                {aboutData.experience_years}
              </h3>
              <p className="mt-1 text-sm font-semibold text-gray-600">
                Tahun Pengalaman
              </p>
            </div>
          </div>

          {/* ===========================
              Content Text
          ============================ */}
          <div>
            <span className="mb-3 inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-[var(--primary)]">
              Tentang Kami
            </span>

            <h2 className="section-title text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              {aboutData.title}
              <span className="mt-1 block text-[var(--primary)]">
                {aboutData.highlight_title}
              </span>
            </h2>

            <p className="section-subtitle mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
              {aboutData.description}
            </p>

            {/* Daftar Fitur Keunggulan */}
            <div className="mt-8 space-y-4">
              {featuresList.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4"
                >
                  <CheckCircle
                    size={22}
                    className="mt-1 flex-shrink-0 text-[var(--primary)]"
                  />
                  <p className="text-base font-medium leading-7 text-gray-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Mini Statistik Tambahan di Bagian Bawah */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-gray-200 pt-8 sm:grid-cols-2">
              <div>
                <h4 className="text-3xl font-bold text-gray-900">{aboutData.stat1_number}</h4>
                <p className="mt-1 text-sm text-gray-500 font-medium">{aboutData.stat1_text}</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-gray-900">{aboutData.stat2_number}</h4>
                <p className="mt-1 text-sm text-gray-500 font-medium">{aboutData.stat2_text}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}