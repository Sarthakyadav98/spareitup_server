import express from 'express';
import cors from 'cors';
import authRoutes from './src/routes/authRoutes.js';
import otpDebugRoutes from './src/routes/otpDebugRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/debug/otp', otpDebugRoutes);

app.get('/', (_req, res) => {
  res.send('Hello from Express + TS');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
