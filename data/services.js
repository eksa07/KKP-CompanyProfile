// data/services.js

export const servicesData = [
  {
    id: "fabrikasi",
    title: "Fabrikasi",
    slug: "fabrikasi",
    shortDescription: "Pekerjaan fabrikasi besi/baja sesuai kebutuhan proyek.",
    description: "Layanan utama kami yang mencakup seluruh proses pengerjaan logam, mulai dari pemotongan, pembentukan, hingga perakitan besi dan baja. Kami memproduksi berbagai macam komponen sesuai dengan spesifikasi dan blueprint teknis proyek Anda dengan tingkat akurasi tinggi.",
    features: [
      "Presisi tinggi dalam setiap ukuran",
      "Pemotongan dan pembentukan material akurat",
      "Menggunakan material standar industri",
      "Pengerjaan sesuai drawing teknis klien"
    ],
    // Garis miring di awal sangat penting agar Next.js membacanya dari root (folder public)
    thumbnail: "/uploads/projects/fabrikasi.webp"
  },
  {
    id: "subcon-subcontractor",
    title: "Subkon / Subcontractor",
    slug: "subcon-subcontractor",
    shortDescription: "Mengerjakan bagian pekerjaan tertentu dari proyek perusahaan lain.",
    description: "SWK Solution Work siap menjadi mitra sub-kontraktor (subcon) terpercaya. Kami menerima pelimpahan bagian pekerjaan tertentu dari perusahaan atau kontraktor utama, khususnya yang berkaitan dengan perakitan logam, pembuatan komponen pendukung, hingga finishing pekerjaan teknis di lapangan.",
    features: [
      "Meringankan beban produksi perusahaan utama",
      "Fleksibel mengikuti standar spesifikasi klien",
      "Sistem pelaporan progres yang transparan",
      "Komitmen tinggi terhadap tenggat waktu proyek"
    ],
    // Samakan path foldernya dengan fabrikasi
    thumbnail: "/uploads/projects/subcon.webp"
  },
  {
    id: "pengelasan",
    title: "Pengelasan",
    slug: "pengelasan",
    shortDescription: "Layanan penyambungan logam profesional menggunakan teknik pengelasan standar industri.",
    description: "Menyediakan jasa pengelasan (welding) profesional untuk berbagai jenis material logam seperti besi, baja, hingga stainless steel. Kami melayani pengelasan untuk perbaikan komponen mesin, penyambungan struktur pipa, hingga perakitan sasis dengan jaminan hasil las yang matang dan kuat.",
    features: [
      "Hasil las matang, tembus, kuat, dan rapi",
      "Melayani metode las standar (SMAW, MIG, Argon)",
      "Pengecekan keretakan (crack test) pada titik rawan",
      "Dikerjakan langsung oleh tenaga welder ahli"
    ],
    // Samakan path foldernya dengan fabrikasi
    thumbnail: "/uploads/projects/pengelasan.webp"
  }
];