"use client";

import Image from "next/image";
import Link from "next/link";

export default function PortfolioCard({ portfolio, onOpenModal }) {
  const isBarang = portfolio.category === "barang";

  const CardContent = (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-gold)]/50 hover:shadow-[0_8px_30px_rgb(218,165,32,0.1)]">
      
      {/* Area Gambar */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a0a0a]">
        {portfolio.thumbnail ? (
          <Image
            src={`/images/${portfolio.thumbnail}`}
            alt={portfolio.title}
            fill
            sizes="(max-width: 768px) 100vw,
                   (max-width: 1200px) 50vw,
                   33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-xs font-medium uppercase tracking-widest text-gray-600">
            No Image
          </span>
        )}

        {/* Badge */}
        <span className="absolute left-4 top-4 z-10 rounded bg-[var(--color-gold)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black shadow-lg">
          {isBarang ? "Barang" : "Jasa"}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-grow flex-col p-6">
        <h3 className="mb-3 line-clamp-2 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[var(--color-gold)]">
          {portfolio.title}
        </h3>

        <p className="line-clamp-3 flex-grow text-sm leading-relaxed text-gray-400">
          {portfolio.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <div className="text-xs font-medium text-gray-500">
            {portfolio.created_at
              ? new Date(portfolio.created_at).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })
              : "-"}
          </div>

          <div className="flex -translate-x-2 items-center text-xs font-bold uppercase tracking-widest text-[var(--color-gold)] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
            {isBarang ? "Lihat Detail" : "Baca Proyek"}

            <svg
              className="ml-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
        </div>
      </div>
    </article>
  );

  if (isBarang) {
    return (
      <button
        type="button"
        onClick={() => onOpenModal(portfolio)}
        className="block h-full w-full text-left outline-none"
      >
        {CardContent}
      </button>
    );
  }

  return (
    <Link
      href={`/portfolio/${portfolio.slug}`}
      className="block h-full w-full outline-none"
    >
      {CardContent}
    </Link>
  );
}