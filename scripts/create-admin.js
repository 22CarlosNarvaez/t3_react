import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const [email, password, ...nameParts] = process.argv.slice(2);
const name = nameParts.join(' ') || 'Administrador';

if (!email || !password) {
  console.error('Uso: node scripts/create-admin.js correo contraseña "Nombre opcional"');
  process.exit(1);
}
if (password.length < 8) {
  console.error('La contraseña debe tener al menos 8 caracteres');
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error('Falta MONGODB_URI en server/.env');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const lower = email.trim().toLowerCase();
  const hash = await bcrypt.hash(password, 12);

  let user = await User.findOne({ email: lower });
  if (user) {
    user.password = hash;
    user.role = 'admin';
    await user.save();
    console.log(`Usuario existente actualizado: ${lower} ahora es ADMIN con la contraseña nueva`);
  } else {
    user = await User.create({ name, email: lower, password: hash, role: 'admin' });
    console.log(`Administrador creado: ${user.email} (cuenta ${user.accountNumber})`);
  }
} catch (err) {
  console.error('Error:', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
