import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getJournals, createJournal, deleteJournal } from '../controllers/journalController.js';

const router = express.Router();

router.route('/').get(protect, getJournals).post(protect, createJournal);

router.route('/:id').delete(protect, deleteJournal);

export default router;
