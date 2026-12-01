import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    accountNumber: { type: String, unique: true },
    balance: { type: Number, default: 2500000 }
  },
  { timestamps: true }
);

userSchema.pre('save', function (next) {
  if (!this.accountNumber) {
    const digits = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join('');
    this.accountNumber = `AB${digits}`;
  }
  next();
});

export default mongoose.model('User', userSchema);