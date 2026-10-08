import User from '../models/model.users.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// 1. Signup / Register User
export const signup = async (req, res) => {
  try {
    const { name, email, password, role, schoolId, branchId } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Is email ke sath user pehle se registered hai." });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create New User
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      schoolId: role !== 'Super Admin' ? schoolId : undefined,
      branchId
    });

    await newUser.save();
    res.status(201).json({ message: "User kamyabi se register ho gaya hai!", userId: newUser._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Login User
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find User
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User nahi mila. Email check karein." });
    }

    // Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Galat password!" });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { id: user._id, role: user.role, schoolId: user.schoolId },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: "Login kamyab raha!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        schoolId: user.schoolId
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};