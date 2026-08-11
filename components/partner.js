"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export default function Partner() {
  const sliderRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  
  // State untuk menampung data partner yang ditarik dari database
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ambil data dari API database /api/partners
  useEffect(() => {
    async function fetchPartners() {
      try {
        const res = await fetch("/api/partners");
        const json = await res.json();
        if (json.success && json.data.length > 0) {
          // Petakan data dari database ke format komponen
          const dbPartners = json.data.map((item) => ({
            id: item.id,
            name: item.name,
            logo: item.logo_url, // Sesuai dengan kolom database partners
          }));
          setPartners(dbPartners);
        }
      } catch (error) {
        console.error("Gagal memuat partner:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPartners();
  }, []);

  // Jika database kosong, kita sediakan fallback data atau array kosong agar tidak error
  const activePartners = partners.length > 0 ? partners : [];

  // Gandakan array 3x [ Kiri(Buffer), Tengah(View), Kanan(Buffer) ]
  // Otomatis menyesuaikan berapapun jumlah partner yang ada di database!
  const duplicatedPartners = [...activePartners, ...activePartners, ...activePartners];

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || activePartners.length === 0) return;

    // Saat web baru dimuat, diam-diam geser posisi scroll ke blok tengah.
    if (slider.scrollLeft === 0) {
      slider.scrollLeft = slider.scrollWidth / 3;
    }

    let animationFrameId;

    // Fungsi Loop yang mengawasi layar 60 frame per detik
    const loopScroll = () => {
      if (!slider) return;
      const oneThird = slider.scrollWidth / 3;

      // 1. Infinite Boundary Check (Batas Kiri & Kanan)
      if (slider.scrollLeft <= 0) {
        slider.scrollLeft += oneThird;
      } else if (slider.scrollLeft >= oneThird * 2) {
        slider.scrollLeft -= oneThird;
      }

      // 2. Auto-scroll berjalan kalau layar tidak sedang di-drag/disentuh
      if (!isDragging) {
        slider.scrollLeft += 1; // Kecepatan auto-geser
      }

      animationFrameId = requestAnimationFrame(loopScroll);
    };

    animationFrameId = requestAnimationFrame(loopScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isDragging, activePartners]);

  // ==========================================
  // Delta Dragging untuk Mouse (Desktop)
  // ==========================================
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (x - startX) * 1.5;
    sliderRef.current.scrollLeft -= walk;
    setStartX(x);
  };

  // ==========================================
  // Delta Dragging untuk Touch (Mobile)
  // ==========================================
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].pageX;
    const walk = (x - startX) * 1.5;
    sliderRef.current.scrollLeft -= walk;
    setStartX(x);
  };

  return (
    <section id="partner" className="bg-white py-24 overflow-hidden">
      <div className="container-custom">
        {/* ================= Heading ================= */}
        <div className="mb-16 flex justify-center">
          <div className="max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-medium text-yellow-700">
              Partner
            </span>

            <h2 className="section-title mt-6">
              Dipercaya oleh Berbagai Mitra
            </h2>

            <p className="section-subtitle mt-5">
              SWK Solution Work telah dipercaya oleh berbagai perusahaan maupun
              pelaku usaha dalam menyelesaikan proyek fabrikasi logam sesuai
              kebutuhan mereka.
            </p>
          </div>
        </div>
      </div>

      {/* ================= Infinite Slider ================= */}
      <div className="relative mx-auto w-full max-w-[1440px]">
        {loading ? (
          <div className="flex justify-center items-center h-24 text-gray-400 text-sm">
            Memuat daftar partner...
          </div>
        ) : activePartners.length === 0 ? (
          <div className="flex justify-center items-center h-24 text-gray-400 text-sm">
            Belum ada data partner. Silakan tambahkan melalui halaman Admin.
          </div>
        ) : (
          <div
            ref={sliderRef}
            className="flex w-full cursor-grab active:cursor-grabbing gap-8 overflow-x-auto px-6 lg:px-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            
            onMouseDown={handleMouseDown}
            onMouseLeave={() => setIsDragging(false)}
            onMouseUp={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            
            onTouchStart={handleTouchStart}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="partner-card group flex h-24 w-48 shrink-0 select-none items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 transition-colors hover:bg-gray-100 p-3"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  draggable={false}
                  className="pointer-events-none max-h-14 w-auto object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}