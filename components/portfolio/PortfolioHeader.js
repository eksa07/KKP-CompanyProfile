export default function PortfolioHeader() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto max-w-7xl px-6 text-center">
        {/* Badge */}
        <span className="inline-block rounded-full bg-[var(--color-gold)]/10 px-4 py-2 text-sm font-semibold text-[var(--color-gold)]">
          Portfolio Kami
        </span>

        {/* Title */}
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
          Hasil Pekerjaan & Produk
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
          SWK Solution Work telah mengerjakan berbagai proyek fabrikasi
          dan menghasilkan produk berkualitas sesuai kebutuhan pelanggan.
          Jelajahi portfolio kami untuk melihat hasil pekerjaan yang telah
          diselesaikan.
        </p>
      </div>
    </section>
  );
}