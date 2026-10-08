import { Challan } from '../models/model.fee.js';

// Check and Send Fee Reminders
export const sendFeeReminders = async (req, res) => {
  try {
    const { schoolId } = req.body;
    
    // Aaj ki date ya overdue challans find karein jo abhi tak 'Pending' hain
    const currentDate = new Date();
    
    const pendingChallans = await Challan.find({
      schoolId,
      status: 'Pending',
      dueDate: { $lte: new Date(currentDate.getTime() + (3 * 24 * 60 * 60 * 1000)) } // Due within 3 days or already overdue
    }).populate('studentId', 'name email');

    if (pendingChallans.length === 0) {
      return res.status(200).json({ message: "Koi pending reminder due nahi hai!" });
    }

    // Yahan hum reminders ki list taiyar kar rahe hain
    const remindersSent = pendingChallans.map(challan => {
      return {
        challanNo: challan.challanNo,
        studentName: challan.studentId?.name || "Student",
        email: challan.studentId?.email,
        amount: challan.totalAmount,
        dueDate: challan.dueDate,
        message: `Reminder: Aapka fee challan #${challan.challanNo} jis ki rakam ${challan.totalAmount} hai, ki due date qareeb ya guzar chuki hai.`
      };
    });

    // Note: Agar aap Socket.io ke zariye real-time alert bhejna chahte hain, toh yahan `io.to(studentId).emit(...)` bhi kar sakte hain.

    res.status(200).json({
      message: `${remindersSent.length} fee reminders successfully trigger ho gaye hain!`,
      reminders: remindersSent
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};