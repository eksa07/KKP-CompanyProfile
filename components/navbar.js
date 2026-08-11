"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: 1, label: "Beranda", href: "/#hero" },
  { id: 2, label: "Tentang Kami", href: "/#about" },
  { id: 3, label: "Layanan", href: "/#services" },
  { id: 4, label: "Portofolio", href: "/portfolio" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Beranda");
  
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // State khusus untuk menyimpan nomor WA dari database
  const [waNumber, setWaNumber] = useState("6283899737128"); // Fallback default

  // Efek untuk mengambil data WA dari API Hero
  useEffect(() => {
    async function fetchWaData() {
      try {
        const res = await fetch("/api/hero");
        const json = await res.json();
        
        if (json.success && json.data && json.data.wa_link) {
          let rawWa = json.data.wa_link;
          // Bersihkan semua karakter selain angka
          let cleanNumber = rawWa.replace(/\D/g, ""); 
          
          // Jika awalan 0, ubah ke 62
          if (cleanNumber.startsWith("0")) {
            cleanNumber = "62" + cleanNumber.substring(1);
          }
          
          if (cleanNumber) setWaNumber(cleanNumber);
        }
      } catch (error) {
        console.error("Gagal mengambil nomor WA untuk Navbar:", error);
      }
    }

    fetchWaData();
  }, []);

  // Efek untuk Scroll Navbar
  useEffect(() => {
    const handleScroll = () => {
      // Cegah navbar kabur saat menu mobile sedang terbuka
      if (isOpen) return;

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    const handleClick = (e) => {
      // Jangan lakukan apa-apa jika yang diklik adalah area header/navbar
      if (e.target.closest("header")) return;
      
      // LOGIKA GABUNGAN:
      if (isOpen) {
        // Jika menu mobile terbuka, klik layar hanya menutup menu
        setIsOpen(false);
      } else {
        // Jika menu mobile tertutup, klik layar akan toggle (muncul/hilang) navbar
        setIsVisible((prev) => !prev);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("click", handleClick);
    };
  }, [lastScrollY, isOpen]);

  const toggleMenu = (e) => {
    if (e) e.stopPropagation(); 
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Pesan otomatis WhatsApp
  const waMessage = "Halo%20SWK%20Solution%20Work,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20yang%20tersedia.";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-black/30 backdrop-blur-md transition-transform duration-500 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav
        className="container-custom flex h-20 items-center justify-between"
        aria-label="Main Navigation"
      >
        <Link
          href="/"
          aria-label="SWK Solution Work"
          className="flex items-center"
        >
          <Image
            src="/images/logo1rev.png"
            alt="SWK Solution Work"
            width={180}
            height={55}
            priority
            className="h-12 w-auto object-contain brightness-0 invert"
          />
        </Link>

        <div className="hidden lg:flex lg:items-center lg:gap-10 h-full">
          <ul className="flex items-center gap-8 h-full">
            {navLinks.map((link) => {
              const isActive = pathname === "/portfolio" 
                ? link.label === "Portofolio" 
                : activeSection === link.label;

              return (
                <li key={link.id} className="flex h-full items-center">
                  <Link
                    href={link.href}
                    onClick={() => setActiveSection(link.label)}
                    className={`relative py-2 text-sm lg:text-base transition-all duration-300 border-b-2 ${
                      isActive
                        ? "!text-white font-bold border-yellow-500"
                        : "!text-gray-200 font-medium border-transparent hover:!text-white hover:border-gray-400"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Tombol Hubungi Kami (Desktop) -> Terhubung ke API */}
          <a
            href={`https://wa.me/${waNumber}?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 inline-flex items-center gap-2 rounded-full bg-yellow-500 px-6 py-2.5 text-sm font-bold tracking-wide text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/30 active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
            </svg>
            Hubungi Kami
          </a>
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle Navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors duration-300 hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X size={28} strokeWidth={2.2} /> : <Menu size={28} strokeWidth={2.2} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-black/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="container-custom flex flex-col py-6">
          {navLinks.map((link) => {
            const isActive = pathname === "/portfolio" 
              ? link.label === "Portofolio" 
              : activeSection === link.label;

            return (
              <li key={link.id}>
                <Link
                  href={link.href}
                  onClick={() => {
                    setActiveSection(link.label);
                    closeMenu();
                  }}
                  className={`block border-b border-white/10 py-4 text-base transition-colors duration-300 ${
                    isActive ? "text-yellow-400 font-bold" : "!text-gray-200 font-medium hover:text-yellow-400"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          
          <li className="mt-6">
            {/* Tombol Hubungi Kami (Mobile) -> Terhubung ke API */}
            <a
              href={`https://wa.me/${waNumber}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-yellow-500 px-6 py-3 text-base font-bold text-black transition-all hover:bg-yellow-400"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
              </svg>
              Hubungi Kami
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}