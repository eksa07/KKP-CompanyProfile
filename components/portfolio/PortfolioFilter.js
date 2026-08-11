"use client";

const categories = [
  { id: "all", label: "Semua Kategori" },
  { id: "jasa", label: "Layanan Jasa" },
  { id: "barang", label: "Produk Barang" },
];

export default function PortfolioFilter({
  activeCategory,
  onCategoryChange,
}) {
  return (
    <section className="py-2 mb-10 flex justify-center">
      <div className="inline-flex flex-wrap items-center justify-center gap-4 md:gap-6 rounded-2xl bg-[#111111] p-2 border border-white/5">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`relative px-6 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 rounded-xl outline-none ${
                isActive
                  ? "bg-[var(--color-gold)]/10 text-[var(--color-gold)] border border-[var(--color-gold)]/30"
                  : "bg-transparent text-gray-400 border border-transparent hover:text-white hover:bg-white/5"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}