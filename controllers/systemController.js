import School from '../models/model.school.js';
import User from '../models/model.users.js';
import { Student } from '../models/model.student.js';
import SchoolModule from '../models/model.modules.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// 1. Check system status (Purani Logic)
export const checkSystemStatus = async (req, res) => {
  try {
    const schoolCount = await School.countDocuments();
    const userCount = await User.countDocuments();
    
    const isSetupDone = schoolCount > 0 && userCount > 0;
    res.json({ isSetupDone });
  } catch (error) {
    res.status(500).json({ error: 'Server error checking system status.' });
  }
};

// 2. Dashboard Stats (Purani Logic)
export const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments().catch(() => 0);
    
    res.status(200).json({
      totalStudents,
      totalTeachers: 0,
      feeCollected: 0,
      attendanceRate: 0
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Initialize Setup (Purani Logic)
export const initializeSystemSetup = async (req, res) => {
  try {
    const { 
      schoolName, 
      schoolEmail, 
      phone, 
      address, 
      currency, 
      academicYear, 
      adminName, 
      adminEmail, 
      password 
    } = req.body;

    if (!schoolName || !schoolEmail || !phone || !address || !currency || !academicYear || !adminName || !adminEmail || !password) {
      return res.status(400).json({ error: 'All fields are required for setup.' });
    }

    const existingSchool = await School.findOne();
    if (existingSchool) {
      return res.status(400).json({ error: 'System is already configured and initialized.' });
    }

    const schoolId = 'SCH-' + Math.floor(1000 + Math.random() * 9000);

    const newSchool = new School({
      schoolId,
      schoolName,
      schoolEmail,
      phone,
      address,
      currency,
      academicYear
    });
    await newSchool.save();

    const newAdmin = new User({
      name: adminName,
      email: adminEmail,
      password: password,
      role: 'Admin',
      schoolId: schoolId
    });
    
    await newAdmin.save();

    const token = jwt.sign(
      { id: newAdmin._id, role: newAdmin.role, schoolId: schoolId },
      process.env.JWT_SECRET || 'supersecretkey',
      { expiresIn: '1d' }
    );

    res.json({
      token,
      role: newAdmin.role,
      schoolId: schoolId,
      message: 'System successfully initialized with School and Admin data.'
    });
  } catch (error) {
    console.error("Setup Initialization Error:", error);
    res.status(500).json({ error: error.message });
  }
};

// 4. Get Role Modules
export const getRoleModules = async (req, res) => {
  try {
    const { schoolId } = req.params;
    let schoolModule = await SchoolModule.findOne({ schoolId });
    
    if (!schoolModule) {
      schoolModule = new SchoolModule({ schoolId });
      await schoolModule.save();
    }
    
    res.status(200).json(schoolModule);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. Update Role Modules
export const updateRoleModules = async (req, res) => {
  try {
    const { schoolId } = req.params;
    const { rolePermissions } = req.body;

    let schoolModule = await SchoolModule.findOneAndUpdate(
      { schoolId },
      { rolePermissions },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({
      success: true,
      message: 'Role-wise module permissions updated successfully!',
      schoolModule
    });
  } catch (error) {
    console.error("Error updating role modules:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};