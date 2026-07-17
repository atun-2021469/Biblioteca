import { Router } from 'express';
import { getBooks, getBookById, createBook, updateBook, deleteBook, registerLoan, registerReturn, getAllLoansData } from './library.controller.js';
import { validateJWT } from '../middlewares/validate-jwt.js';

const router = Router();

// Rutas Públicas (Lectura)
router.get('/books', getBooks);
router.get('/books/:id', getBookById);

// Rutas Protegidas (CRUD y Transacciones)
router.post('/books', validateJWT, createBook);
router.put('/books/:id', validateJWT, updateBook);
router.delete('/books/:id', validateJWT, deleteBook);

router.post('/loans', validateJWT, registerLoan);
router.post('/returns', validateJWT, registerReturn);

// Ruta para interconexión con Servicio de Estadísticas
router.get('/internal/loans-data', getAllLoansData);

export default router;