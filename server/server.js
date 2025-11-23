// import express from 'express';
// import dotenv from 'dotenv';
// import cors from 'cors';
// import connectDB from './config/db.js';

// import userRoutes from './routes/userRoutes.js';
// import chatbotRoutes from './routes/chatbotRoutes.js';
// import todoRoutes from './routes/todoRoutes.js';
// import habitRoutes from './routes/habitRoutes.js';
// import journalRoutes from './routes/journalRoutes.js';
// import aiChatRoutes from './routes/aiChatRoutes.js';

// dotenv.config();

// // Koneksi MongoDB
// connectDB();

// const app = express();
// app.use(express.json());
// app.use(cors());

// // Routes
// app.use('/api/auth', userRoutes);
// app.use('/api/aichat', aiChatRoutes);
// app.use('/api/chatbot', chatbotRoutes);
// app.use('/api/todos', todoRoutes);
// app.use('/api/habits', habitRoutes);
// app.use('/api/journal', journalRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import chatbotRoutes from './routes/chatbotRoutes.js';
import todoRoutes from './routes/todoRoutes.js';
import habitRoutes from './routes/habitRoutes.js';
import journalRoutes from './routes/journalRoutes.js';
import aiChatRoutes from './routes/aiChatRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', userRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/aichat', aiChatRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`✅ Server running at http://localhost:${PORT}`));
