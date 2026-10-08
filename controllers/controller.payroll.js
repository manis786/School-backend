import { Staff, Payroll } from '../models/model.payroll.js';

// 1. Add New Staff Member
export const addStaff = async (req, res) => {
  try {
    const { schoolId, name, email, role, baseSalary, phone } = req.body;
    
    const staff = new Staff({ schoolId, name, email, role, baseSalary, phone });
    await staff.save();
    
    res.status(201).json({ message: "Staff member kamyabi se add ho gaya!", staff });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Generate Monthly Payroll for Staff
export const generatePayroll = async (req, res) => {
  try {
    const { schoolId, staffId, month, allowances = 0, deductions = 0 } = req.body;

    const staff = await Staff.findById(staffId);
    if (!staff) {
      return res.status(404).json({ message: "Staff member nahi mila!" });
    }

    const netSalary = staff.baseSalary + Number(allowances) - Number(deductions);

    const payroll = new Payroll({
      schoolId,
      staffId,
      month,
      baseSalary: staff.baseSalary,
      allowances,
      deductions,
      netSalary
    });

    await payroll.save();
    res.status(201).json({ message: "Monthly payroll generate ho gayi!", payroll });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Mark Payroll as Paid
export const payPayroll = async (req, res) => {
  try {
    const { payrollId } = req.body;
    
    const payroll = await Payroll.findById(payrollId);
    if (!payroll) {
      return res.status(404).json({ message: "Payroll record nahi mila!" });
    }

    payroll.status = 'Paid';
    payroll.paidAt = Date.now();
    await payroll.save();

    res.status(200).json({ message: "Salary successfully disburse ho gayi aur status Paid ho gaya!", payroll });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. GET all staff members for a school — GET /payroll/staff?schoolId=xxx
export const getAllStaff = async (req, res) => {
  try {
    const { schoolId } = req.query;

    if (!schoolId) {
      return res.status(400).json({ message: "schoolId query parameter zaroori hai!" });
    }

    const staffList = await Staff.find({ schoolId });
    res.status(200).json({ staffList });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. GET payroll records by school and month — GET /payroll?schoolId=xxx&month=xxx
export const getPayrollByMonth = async (req, res) => {
  try {
    const { schoolId, month } = req.query;

    if (!schoolId) {
      return res.status(400).json({ message: "schoolId query parameter zaroori hai!" });
    }

    // Query object: schoolId hamesha, month sirf tab jab diya gaya ho
    const query = { schoolId };
    if (month) query.month = month;

    // staffId populate karo taakay staff ki details bhi aayen
    const payrollRecords = await Payroll.find(query).populate('staffId', 'name email role');
    res.status(200).json({ payrollRecords });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
