import SchoolModule from '../models/model.modules.js';

// Get modules status for a specific school
export const getSchoolModules = async (req, res) => {
  try {
    const { schoolId } = req.params;
    
    let schoolModules = await SchoolModule.findOne({ schoolId });
    
    // Agar pehle se entry nahi hai toh default sab enable karke create kar do
    if (!schoolModules) {
      schoolModules = await SchoolModule.create({ schoolId });
    }

    res.status(200).json({ success: true, modules: schoolModules.modules });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update/Toggle module status (Enable/Disable)
export const updateSchoolModules = async (req, res) => {
  try {
    const { schoolId } = req.params;
    const { modules } = req.body; // e.g. { student: false, fees: true }

    const updatedModules = await SchoolModule.findOneAndUpdate(
      { schoolId },
      { $set: { modules } },
      { new: true, upsert: true }
    );

    res.status(200).json({ 
      success: true, 
      message: 'Modules updated successfully!', 
      modules: updatedModules.modules 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};