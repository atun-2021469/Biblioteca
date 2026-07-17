import { Schema, model } from 'mongoose';

const authSchema = new Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  contrasenia: { type: String, required: true }
}, { timestamps: true });

export default model('User', authSchema);