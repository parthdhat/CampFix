import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
} from '../controllers/complaints.controller.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// configure storage with absolute path
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads')); // backend/uploads folder
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  },
});

const upload = multer({ storage });

const router = Router();

// Use upload.single('image') middleware for creating complaint
router.post('/', authenticate, authorize('student'), upload.single('image'), createComplaint);
router.get('/my', authenticate, authorize('student'), getMyComplaints);
router.get('/', authenticate, authorize('admin', 'authority'), getAllComplaints);
router.put('/:id/status', authenticate, authorize('admin', 'authority'), updateComplaintStatus);
router.delete('/:id', authenticate, deleteComplaint);

export default router;
