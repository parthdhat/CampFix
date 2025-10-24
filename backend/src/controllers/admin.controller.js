import { query } from '../config/db.js';

export async function getReports(req, res, next) {
  try {
    const [counts] = await query(
      `SELECT 
        SUM(status='pending') AS pending,
        SUM(status='in_progress') AS in_progress,
        SUM(status='resolved') AS resolved,
        COUNT(*) AS total
      FROM complaints;`
    );

    const categoryBreakdown = await query(
      `SELECT category, 
              COUNT(*) AS total,
              SUM(status='resolved') AS resolved
       FROM complaints
       GROUP BY category`
    );

    res.json({ summary: counts, byCategory: categoryBreakdown });
  } catch (err) {
    next(err);
  }
}
