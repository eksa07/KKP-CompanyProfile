export default function Loading() {
  return (
    <main className="bg-white min-h-screen">
      <section className="container-custom py-24">
        <div className="animate-pulse space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="h-10 w-64 rounded bg-gray-200" />
            <div className="h-5 w-full max-w-2xl rounded bg-gray-200" />
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-10 w-28 rounded-full bg-gray-200"
              />
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-gray-200"
              >
                <div className="aspect-[4/3] bg-gray-200" />

                <div className="space-y-4 p-5">
                  <div className="h-6 w-3/4 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="h-4 w-5/6 rounded bg-gray-200" />

                  <div className="h-10 w-32 rounded-lg bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}