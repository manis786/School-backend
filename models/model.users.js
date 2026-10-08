import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['Admin', 'Teacher', 'Student', 'Parent', 'Accountant'], required: true },
  schoolId: { type: String, required: true }
}, { timestamps: true });

// Auto-hash password before saving to database
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    throw error; // Mongoose async hook mein error throw karne se save ruk jata hai
  }
});

const User = mongoose.model('User', userSchema);
export default User;