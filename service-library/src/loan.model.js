import { Schema, model } from 'mongoose';

const loanSchema = new Schema({
  libroId: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
  usuarioId: { type: String, required: true }, // Referencia estructurada al ID del token JWT
  fechaPrestamo: { type: Date, default: Date.now },
  fechaDevolucion: { type: Date },
  estado: { type: String, enum: ['ACTIVO', 'DEVUELTO'], default: 'ACTIVO' }
}, { timestamps: true });

export default model('Loan', loanSchema);