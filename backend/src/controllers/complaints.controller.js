import Joi from 'joi';
import { query } from '../config/db.js';

const createSchema = Joi.object({
  category: Joi.string().valid('mess', 'hostel', 'water', 'wifi', 'other').required(),
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().min(3).max(2000).required(),
  image_url: Joi.string().uri().allow('', null),
});

export async function createComplaint(req, res, next) {
  try {
    const { category, title, description } = req.body;

    // Handle optional uploaded file
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    // Insert into DB
    const result = await query(
      `INSERT INTO complaints (user_id, category, title, description, status, created_at, updated_at, image_url)
       VALUES (?, ?, ?, ?, 'pending', NOW(), NOW(), ?)`,
      [req.user.id, category, title, description, image_url]
    );

    const [row] = await query('SELECT * FROM complaints WHERE id = ?', [result.insertId]);
    res.status(201).json(row);
  } catch (err) {
    console.error('Create complaint error:', err);
    res.status(500).json({ message: 'Server error creating complaint' });
  }
}



export async function getMyComplaints(req, res, next) {
  try {
    const rows = await query('SELECT * FROM complaints WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

export async function getAllComplaints(req, res, next) {
  try {
    const rows = await query('SELECT * FROM complaints ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

const statusSchema = Joi.object({
  status: Joi.string().valid('pending', 'in_progress', 'resolved').required(),
});

export async function updateComplaintStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = await statusSchema.validateAsync(req.body);

    const [existing] = await query('SELECT status FROM complaints WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ message: 'Complaint not found' });

    await query('UPDATE complaints SET status = ?, updated_at = NOW() WHERE id = ?', [status, id]);
  

    const [row] = await query('SELECT * FROM complaints WHERE id = ?', [id]);
    res.json(row);
  } catch (err) {
    if (err.isJoi) return res.status(400).json({ message: err.message });
    next(err);
  }
}

export async function deleteComplaint(req, res, next) {
  try {
    const { id } = req.params;
    const [own] = await query('SELECT user_id FROM complaints WHERE id = ?', [id]);
    if (!own) return res.status(404).json({ message: 'Complaint not found' });
    if (own.user_id !== req.user.id && !['admin', 'authority'].includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await query('DELETE FROM complaints WHERE id = ?', [id]);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
