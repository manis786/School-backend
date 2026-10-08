import mongoose from 'mongoose';

const schoolModulesSchema = new mongoose.Schema({
  schoolId: { type: String, required: true, unique: true },
  rolePermissions: {
    type: mongoose.Schema.Types.Mixed,
    default: {
      admin: {
        student: { main: true, subItems: { 'Student Details': true, 'Student Admission': true, 'Online Admission': true, 'Disabled Students': true, 'Multi Class Student': true, 'Bulk Delete': true, 'Student Categories': true, 'Student House': true, 'Disable Reason': true } },
        frontOffice: { main: true, subItems: { 'Admission Enquiry': true, 'Visitor Book': true, 'Phone Call Log': true, 'Postal Dispatch': true, 'Postal Receive': true, 'Complain': true, 'Setup Front Office': true } },
        fees: { main: true, subItems: { 'Collect Fees': true, 'Offline Bank Payments': true, 'Search Fees Payment': true, 'Search Due Fees': true, 'Fees Master': true, 'Quick Fees': true, 'Fees Group': true, 'Fees Type': true, 'Fees Discount': true, 'Fees Carry Forward': true, 'Fees Reminder': true } },
        academics: { main: true, subItems: { 'Class Timetable': true, 'Teachers Timetable': true, 'Assign Class Teacher': true, 'Promote Students': true, 'Subject Group': true, 'Subjects': true, 'Class': true, 'Sections': true } },
        attendance: { main: true, subItems: { 'Student Attendance': true, 'Approve Leave': true, 'Attendance By Date': true, 'QR Code Attendance': true } },
        exams: { main: true, subItems: { 'Exam Group': true, 'Exam Schedule': true, 'Exam Result': true, 'Design Admit Card': true, 'Print Admit Card': true, 'Design Marksheet': true, 'Print Marksheet': true, 'Marks Grade': true, 'Marks Division': true, 'Online Examinations': true } },
        hr: { main: true, subItems: { 'Staff Directory': true, 'Staff Attendance': true, 'Payroll': true, 'Approve Leave Request': true, 'Apply Leave': true, 'Leave Type': true, 'Teachers Rating': true, 'Department': true, 'Designation': true, 'Disabled Staff': true } },
        finance: { main: true, subItems: { 'Add Income': true, 'Search Income': true, 'Income Head': true, 'Add Expense': true, 'Search Expense': true, 'Expense Head': true } },
        online: { main: true, subItems: { 'Online Course': true, 'Gmeet Live Classes': true, 'Zoom Live Classes': true, 'Question Bank': true } },
        facilities: { main: true, subItems: { 'Library': true, 'Inventory': true, 'Transport': true, 'Hostel': true } },
        settings: { main: true, subItems: { 'General Setting': true, 'Session Setting': true, 'Notification Setting': true, 'Whatsapp Messaging': true, 'SMS Setting': true, 'Email Setting': true, 'Payment Methods': true, 'Backup Restore': true, 'Users': true, 'Modules': true } }
      },
      accountant: {
        fees: { main: true, subItems: { 'Collect Fees': true, 'Offline Bank Payments': true, 'Search Fees Payment': true, 'Search Due Fees': true, 'Fees Master': true, 'Quick Fees': true, 'Fees Group': true, 'Fees Type': true, 'Fees Discount': true, 'Fees Carry Forward': true, 'Fees Reminder': true } },
        finance: { main: true, subItems: { 'Add Income': true, 'Search Income': true, 'Income Head': true, 'Add Expense': true, 'Search Expense': true, 'Expense Head': true } }
      },
      teacher: {
        academics: { main: true, subItems: { 'Class Timetable': true, 'Teachers Timetable': true, 'Assign Class Teacher': true, 'Promote Students': true, 'Subject Group': true, 'Subjects': true, 'Class': true, 'Sections': true } },
        attendance: { main: true, subItems: { 'Student Attendance': true, 'Approve Leave': true, 'Attendance By Date': true, 'QR Code Attendance': true } },
        exams: { main: true, subItems: { 'Exam Group': true, 'Exam Schedule': true, 'Exam Result': true, 'Marks Grade': true, 'Marks Division': true } }
      },
      student: {
        academics: { main: true, subItems: { 'Class Timetable': true } },
        attendance: { main: true, subItems: { 'Student Attendance': true } },
        exams: { main: true, subItems: { 'Exam Result': true } }
      }
    }
  }
}, { timestamps: true });

export default mongoose.model('SchoolRoleModule', schoolModulesSchema);