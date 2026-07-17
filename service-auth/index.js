import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './src/auth.route.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);

mongoose.connect(process.env.URI_MONGODB)
  .then(() => {
    console.log('Auth DB Connected');
    app.listen(process.env.PORT, () => console.log(`Auth Service running on port ${process.env.PORT}`));
  })
  .catch(err => console.error('DB Connection Error:', err));