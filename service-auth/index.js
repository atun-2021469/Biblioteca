import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import argon2 from 'argon2'; // Importamos argon2 para hashear la contraseña inicial
import authRoutes from './src/auth.route.js';
import User from './src/auth.model.js'; // Importamos el modelo para la siembra

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);

// Función de siembra (Seeding)
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const hashedPassword = await argon2.hash('Admin123*'); // Contraseña segura inicial
      const admin = new User({
        nombre: 'Administrador Principal',
        correo: 'admin@biblioteca.com',
        contrasenia: hashedPassword,
        role: 'admin'
      });
      await admin.save();
      console.log('Usuario administrador semilla creado correctamente.');
    }
  } catch (err) {
    console.error('Error al inicializar el usuario admin:', err);
  }
};

mongoose.connect(process.env.URI_MONGODB)
  .then(async () => {
    console.log('Auth DB Connected');
    await seedAdmin(); // Ejecutamos la siembra antes de levantar el servidor
    app.listen(process.env.PORT, () => console.log(`Auth Service running on port ${process.env.PORT}`));
  })
  .catch(err => console.error('DB Connection Error:', err));