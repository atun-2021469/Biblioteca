import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import User from './auth.model.js';

export const register = async (req, res) => {
  try {
    const { nombre, correo, contrasenia } = req.body;
    const hashedPassword = await argon2.hash(contrasenia);
    
    const newUser = new User({ nombre, correo, contrasenia: hashedPassword });
    await newUser.save();
    
    res.status(201).json({ success: true, message: 'Usuario registrado exitosamente.' });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { correo, contrasenia } = req.body;
    const user = await User.findOne({ correo });
    
    if (!user || !(await argon2.verify(user.contrasenia, contrasenia))) {
      return res.status(401).json({ success: false, message: 'Credenciales inválidas.' });
    }
    
    // Generar token incluyendo el rol en el payload para mayor seguridad
    const token = jwt.sign(
      { id: user._id, correo: user.correo, role: user.role }, 
      process.env.JWT_SECRET, 
      { expiresIn: '8h' }
    );

    // Respuesta con el token y el objeto de usuario completo
    res.status(200).json({ 
      success: true, 
      token,
      user: {
        id: user._id,
        nombre: user.nombre,
        correo: user.correo,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};