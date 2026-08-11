import db from "@/lib/db";

export async function getAllPublishedPortfolios() {
  const [rows] = await db.query(`
    SELECT *
    FROM portfolios
    WHERE status = 'published'
    ORDER BY created_at DESC
  `);

  return rows;
}

export async function getPortfolioBySlug(slug) {
  const [rows] = await db.query(
    `
      SELECT *
      FROM portfolios
      WHERE slug = ?
      LIMIT 1
    `,
    [slug]
  );

  return rows[0];
}