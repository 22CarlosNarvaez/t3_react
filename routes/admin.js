import { Router } from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';

const router = Router();
router.use(auth, admin);

const dto = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  accountNumber: u.accountNumber,
  balance: u.balance,
  createdAt: u.createdAt
});

router.get('/stats', async (_req, res) => {
  const [total, admins, agg] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'admin' }),
    User.aggregate([{ $group: { _id: null, total: { $sum: '$balance' } } }])
  ]);
  res.json({ totalUsers: total, totalAdmins: admins, totalBalance: agg[0]?.total || 0 });
});

router.get('/users', async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ users: users.map(dto) });
});

router.patch('/users/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'ID inválido' });

  const update = {};
  if (req.body.balance !== undefined) {
    const b = Number(req.body.balance);
    if (!Number.isFinite(b) || b < 0) return res.status(400).json({ message: 'Saldo inválido' });
    update.balance = b;
  }
  if (req.body.role !== undefined) {
    if (!['user', 'admin'].includes(req.body.role)) return res.status(400).json({ message: 'Rol inválido' });
    if (id === req.userId && req.body.role !== 'admin') {
      return res.status(400).json({ message: 'No puedes quitarte tu propio rol de administrador' });
    }
    update.role = req.body.role;
  }
  if (!Object.keys(update).length) return res.status(400).json({ message: 'Nada para actualizar' });

  const user = await User.findByIdAndUpdate(id, update, { new: true });
  if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json({ user: dto(user) });
});

router.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'ID inválido' });
  if (id === req.userId) return res.status(400).json({ message: 'No puedes eliminar tu propia cuenta' });
  const user = await User.findByIdAndDelete(id);
  if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
  res.json({ ok: true });
});

export default router;