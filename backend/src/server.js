import dotenv from 'dotenv';
import app from './app.js';
import { pool } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await pool.query('SELECT 1');
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`CampFix backend running on http://localhost:${PORT}`);
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Failed to start server. DB connection error:', err.message);
    process.exit(1);
  }
}

start();
