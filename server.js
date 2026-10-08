import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import userRoutes from './routes/route.users.js'; // <-- Import route
import feeRoutes from './routes/route.fee.js'; // <-- Import route
import reminderRoutes from './routes/route.reminder.js';
import payrollRoutes from './routes/route.payroll.js';
import examRoutes from './routes/route.exam.js';
import studentRoutes from './routes/route.student.js';
import systemRoutes from './routes/systemRoutes.js';
import moduleRoutes from './routes/moduleRoutes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());
app.use('/api/system', systemRoutes);
app.use('/api/modules', moduleRoutes);

// Database Connect
connectDB();

// API Routes
app.use('/api/users', userRoutes); // <-- Use route
app.use('/api/fee', feeRoutes); // <-- Use route
app.use('/api/students', studentRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/payroll', payrollRoutes);
app.use('/api/reminders', reminderRoutes);
// let users = [];
// app.post('/api/users/login', (req, res) => {
//   const { email, password } = req.body;
//   res.json({ token: 'sample-token', role: 'Admin', schoolId: 'SCH001' });
// });
// Socket.io Real-Time Connection
io.on('connection', (socket) => {
  console.log(`User Connected: ${socket.id}`);

  socket.on('user_online', (userId) => {
    socket.broadcast.emit('update_status', { userId, status: 'online' });
  });

  socket.on('disconnect', () => {
    console.log(`User Disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});