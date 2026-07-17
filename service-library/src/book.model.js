import { Schema, model } from 'mongoose';

const bookSchema = new Schema({
  titulo: { type: String, required: true, index: true },
  autor: { type: String, required: true },
  categoria: { type: String, required: true },
  anio: { type: Number, required: true },
  disponible: { type: Boolean, default: true }
}, { timestamps: true });

export default model('Book', bookSchema);