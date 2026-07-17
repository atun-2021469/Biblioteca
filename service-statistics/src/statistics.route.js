import { Router } from 'express';
import { getGeneralSummary, getTopBorrowedBooks, getCategoryStats } from './statistics.controller.js';

const router = Router();

router.get('/summary', getGeneralSummary);
router.get('/top-books', getTopBorrowedBooks);
router.get('/categories', getCategoryStats);

export default router;