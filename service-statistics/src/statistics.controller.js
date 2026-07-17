import axios from 'axios';

// Utilidad interna para centralizar la recolección de datos mediante Axios
const fetchLibraryData = async () => {
  const booksRes = await axios.get(`${process.env.LIBRARY_SERVICE_URL}/books`);
  const loansRes = await axios.get(`${process.env.LIBRARY_SERVICE_URL}/internal/loans-data`);
  return { books: booksRes.data.data, loans: loansRes.data.data };
};

export const getGeneralSummary = async (req, res) => {
  try {
    const { books, loans } = await fetchLibraryData();
    
    const summary = {
      totalLibros: books.length,
      librosDisponibles: books.filter(b => b.disponible).length,
      librosPrestados: books.filter(b => !b.disponible).length,
      historicoPrestamos: loans.length,
      prestamosActivos: loans.filter(l => l.estado === 'ACTIVO').length
    };
    
    res.json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error de agregación de datos remotos.' });
  }
};

export const getTopBorrowedBooks = async (req, res) => {
  try {
    const { loans } = await fetchLibraryData();
    
    // Generación de Matriz de Frecuencias
    const frequencyMap = loans.reduce((acc, loan) => {
      const bookTitle = loan.libroId?.titulo || 'Desconocido';
      acc[bookTitle] = (acc[bookTitle] || 0) + 1;
      return acc;
    }, {});

    const topBooks = Object.entries(frequencyMap)
      .map(([titulo, count]) => ({ titulo, prestamos: count }))
      .sort((a, b) => b.prestamos - a.prestamos)
      .slice(0, 5);

    res.json({ success: true, data: topBooks });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Fallo en la extracción de frecuencias.' });
  }
};

export const getCategoryStats = async (req, res) => {
  try {
    const { loans } = await fetchLibraryData();
    
    const categoryMap = loans.reduce((acc, loan) => {
      const cat = loan.libroId?.categoria || 'Sin Categoría';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    res.json({ success: true, data: categoryMap });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error procesando segmentación categórica.' });
  }
};