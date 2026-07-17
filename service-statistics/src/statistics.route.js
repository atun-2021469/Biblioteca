import { Router } from 'express';
import { getGeneralSummary, getTopBorrowedBooks, getCategoryStats, getRecommendations } from './statistics.controller.js';

const router = Router();

router.get('/summary', getGeneralSummary);
router.get('/top-books', getTopBorrowedBooks);
router.get('/categories', getCategoryStats);
router.get('/recommendations/:category', getRecommendations);

export default router;