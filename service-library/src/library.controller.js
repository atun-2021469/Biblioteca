import Book from './book.model.js';
import Loan from './loan.model.js';

// Gestión del Catálogo (CRUD)
export const getBooks = async (req, res) => {
  try {
    const filters = {};
    if (req.query.titulo) filters.titulo = new RegExp(req.query.titulo, 'i');
    if (req.query.autor) filters.autor = new RegExp(req.query.autor, 'i');
    if (req.query.categoria) filters.categoria = new RegExp(req.query.categoria, 'i');
    const books = await Book.find(filters);
    res.json({ success: true, data: books });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Libro no encontrado.' });
    res.json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json({ success: true, data: book });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: book });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Libro removido del catálogo.' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Gestión de Préstamos y Devoluciones
export const registerLoan = async (req, res) => {
  try {
    const { libroId } = req.body;
    const book = await Book.findById(libroId);
    
    if (!book || !book.disponible) {
      return res.status(400).json({ success: false, message: 'Libro no disponible para préstamo.' });
    }
    
    book.disponible = false;
    await book.save();
    
    const loan = new Loan({ libroId, usuarioId: req.user.id });
    await loan.save();
    
    res.status(201).json({ success: true, data: loan });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const registerReturn = async (req, res) => {
  try {
    const { prestamoId } = req.body;
    const loan = await Loan.findById(prestamoId);
    
    if (!loan || loan.estado === 'DEVUELTO') {
      return res.status(400).json({ success: false, message: 'Registro de préstamo inválido o ya devuelto.' });
    }
    
    loan.estado = 'DEVUELTO';
    loan.fechaDevolucion = new Date();
    await loan.save();
    
    const book = await Book.findById(loan.libroId);
    if (book) {
      book.disponible = true;
      await book.save();
    }
    
    res.json({ success: true, message: 'Devolución procesada correctamente.' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Endpoint Interno para Analítica (Comunicación Inter-servicios)
export const getAllLoansData = async (req, res) => {
  try {
    const loans = await Loan.find().populate('libroId');
    res.json({ success: true, data: loans });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};