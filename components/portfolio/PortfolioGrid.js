import PortfolioCard from "./PortfolioCard";
import EmptyState from "./EmptyState"; // <-- PERBAIKAN: Kurung kurawal dihapus kembali

export default function PortfolioGrid({
  portfolios,
  onOpenModal,
}) {
  if (!portfolios || portfolios.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className="py-12">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {portfolios.map((portfolio) => (
          <PortfolioCard
            key={portfolio.id}
            portfolio={portfolio}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>
    </section>
  );
}