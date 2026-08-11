"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export default function PortfolioModal({
  portfolio,
  isOpen,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !portfolio) return null;

  const publishDate = portfolio.created_at
    ? new Date(portfolio.created_at).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 rounded-full bg-white p-2 shadow transition hover:bg-gray-100"
        >
          <X size={22} />
        </button>

        {/* Thumbnail */}
        <div className="relative h-72 w-full md:h-96">
          <Image
            src={`/images/${portfolio.thumbnail}`}
            alt={portfolio.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="space-y-8 p-8">
          <div>
            <span className="rounded-full bg-[var(--color-gold)] px-3 py-1 text-xs font-semibold text-white">
              Barang
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              {portfolio.title}
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              {portfolio.description}
            </p>
          </div>

          {/* Publish Date */}
          <div className="border-t pt-6 text-sm text-gray-500">
            Dipublikasikan pada <strong>{publishDate}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}