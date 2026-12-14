const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

module.exports = async (req, res) => {
  try {
    // GET: ambil semua data
    if (req.method === 'GET') {
      const { rows } = await pool.query(
        'SELECT * FROM produk ORDER BY id DESC'
      );
      return res.status(200).json(rows);
    }

    // POST: tambah data baru
    if (req.method === 'POST') {
      const { nama, harga } = req.body || {};

      if (!nama || harga === undefined) {
        return res.status(400).json({ error: 'nama dan harga wajib diisi' });
      }

      const { rows } = await pool.query(
        'INSERT INTO produk (nama, harga) VALUES ($1, $2) RETURNING *',
        [nama, harga]
      );
      return res.status(201).json(rows[0]);
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method tidak diizinkan' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
};