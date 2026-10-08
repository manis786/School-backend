import { FeeStructure, Challan } from '../models/model.fee.js';

// 1. Set Fee Structure for a Class
export const setFeeStructure = async (req, res) => {
  try {
    const { schoolId, className, tuitionFee, transportFee, labFee, libraryFee, annualCharges } = req.body;
    
    let structure = await FeeStructure.findOne({ schoolId, className });
    if (structure) {
      structure = await FeeStructure.findOneAndUpdate(
        { schoolId, className },
        { tuitionFee, transportFee, labFee, libraryFee, annualCharges },
        { new: true }
      );
      return res.status(200).json({ message: "Fee structure update ho gaya hai!", structure });
    }

    structure = new FeeStructure({ schoolId, className, tuitionFee, transportFee, labFee, libraryFee, annualCharges });
    await structure.save();
    res.status(201).json({ message: "Fee structure create ho gaya hai!", structure });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Generate Monthly Challan for Student
export const generateChallan = async (req, res) => {
  try {
    const { schoolId, studentId, className, month, dueDate } = req.body;

    const feeStructure = await FeeStructure.findOne({ schoolId, className });
    if (!feeStructure) {
      return res.status(404).json({ message: "Is class ka fee structure nahi mila!" });
    }

    const totalAmount = feeStructure.tuitionFee + feeStructure.transportFee + feeStructure.labFee + feeStructure.libraryFee + feeStructure.annualCharges;
    const challanNo = `CH-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const qrCodeData = `SchoolID:${schoolId}|Student:${studentId}|Amount:${totalAmount}|Challan:${challanNo}`;

    const newChallan = new Challan({
      schoolId,
      studentId,
      challanNo,
      month,
      totalAmount,
      dueDate,
      qrCodeData
    });

    await newChallan.save();
    res.status(201).json({ message: "Challan kamyabi se generate ho gaya!", newChallan });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Pay Challan
export const payChallan = async (req, res) => {
  try {
    const { challanId, paymentMethod, transactionId } = req.body;

    const challan = await Challan.findById(challanId);
    if (!challan) {
      return res.status(404).json({ message: "Challan nahi mila!" });
    }

    if (challan.status === 'Paid') {
      return res.status(400).json({ message: "Yeh challan pehle hi pay ho chuka hai!" });
    }

    // Update status to Paid
    challan.status = 'Paid';
    challan.paymentMethod = paymentMethod || 'Online Gateway';
    challan.transactionId = transactionId || `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    challan.paidAt = Date.now();

    await challan.save();

    res.status(200).json({
      message: "Payment kamyabi se record ho gayi aur challan Paid ho gaya!",
      challan
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. GET all challans for a school — GET /fee/challans?schoolId=xxx&status=xxx(optional)
export const getAllChallans = async (req, res) => {
  try {
    const { schoolId, status } = req.query;

    if (!schoolId) {
      return res.status(400).json({ message: "schoolId query parameter zaroori hai!" });
    }

    // Query object: schoolId hamesha, status sirf tab jab diya gaya ho
    const query = { schoolId };
    if (status) query.status = status;

    const challans = await Challan.find(query);
    res.status(200).json({ challans });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. GET all fee structures for a school — GET /fee/structures?schoolId=xxx
export const getFeeStructures = async (req, res) => {
  try {
    const { schoolId } = req.query;

    if (!schoolId) {
      return res.status(400).json({ message: "schoolId query parameter zaroori hai!" });
    }

    const structures = await FeeStructure.find({ schoolId });
    res.status(200).json({ structures });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. GET all challans for a specific student — GET /fee/challans/student/:studentId
export const getChallansByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;

    const challans = await Challan.find({ studentId });

    if (!challans.length) {
      return res.status(404).json({ message: "Is student ka koi challan nahi mila!" });
    }

    res.status(200).json({ challans });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
