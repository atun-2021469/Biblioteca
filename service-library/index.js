import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import libraryRoutes from './src/library.route.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', libraryRoutes);

mongoose.connect(process.env.URI_MONGODB)
  .then(() => {
    console.log('Library DB Connected');
    app.listen(process.env.PORT, () => console.log(`Library Service running on port ${process.env.PORT}`));
  })
  .catch(err => console.error('DB Connection Error:', err));