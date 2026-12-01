import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import User from './models/User.js';

const app = express();
const allowed = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim().replace(/\/$/, ''));

app.use(helmet());
app.use(cors({ origin: allowed }));
app.use(express.json());

app.get('/', (_req, res) => res.json({ ok: true, service: 'Aurora Bank API' }));
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

app.use((_req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));

const PORT = process.env.PORT || 5000;

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error('Faltan variables de entorno: MONGODB_URI y/o JWT_SECRET');
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB conectado');

    const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    if (adminEmail) {
      const r = await User.updateOne({ email: adminEmail }, { role: 'admin' });
      console.log(
        r.matchedCount
          ? `Administrador activo: ${adminEmail}`
          : `ADMIN_EMAIL=${adminEmail} aún no está registrado; será admin al crear su cuenta`
      );
    }

    app.listen(PORT, () => console.log(`API Aurora Bank en puerto ${PORT}`));
  })
  .catch((err) => {
    console.error('Error conectando a MongoDB:', err.message);
    process.exit(1);
  });