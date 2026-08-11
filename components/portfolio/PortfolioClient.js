"use client";

import { useMemo, useState } from "react";
import PortfolioFilter from "@/components/portfolio/PortfolioFilter";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import PortfolioModal from "@/components/portfolio/PortfolioModal";

export default function PortfolioClient({ initialPortfolios }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);

  const filteredPortfolios = useMemo(() => {
    if (activeCategory === "all") {
      return [...initialPortfolios].sort((a, b) => {
        const catA = (a.category || "").toLowerCase();
        const catB = (b.category || "").toLowerCase();
        
        if (catA === "jasa" && catB !== "jasa") return -1;
        if (catA !== "jasa" && catB === "jasa") return 1;
        return 0;
      });
    }

    return initialPortfolios.filter(
      (portfolio) => (portfolio.category || "").toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory, initialPortfolios]);

  return (
    <>
      <div className="mb-12 flex justify-center">
        <PortfolioFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      <PortfolioGrid
        portfolios={filteredPortfolios}
        onOpenModal={setSelectedPortfolio}
      />

      <PortfolioModal
        portfolio={selectedPortfolio}
        isOpen={selectedPortfolio !== null}
        onClose={() => setSelectedPortfolio(null)}
      />
    </>
  );
}