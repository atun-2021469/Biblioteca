import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import statisticsRoutes from './src/statistics.route.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/statistics', statisticsRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Statistics Service running on port ${process.env.PORT}`);
});