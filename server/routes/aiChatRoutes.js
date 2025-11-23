import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import { protect } from '../middleware/authMiddleware.js';
import Chat from '../models/AIChat.js';

dotenv.config();
const router = express.Router();

// ✅ Ambil semua chat user
router.get('/', protect, async (req, res) => {
  const chats = await Chat.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(chats);
});

// ✅ Kirim teks ke AI + simpan hasilnya ke MongoDB
router.post('/analyze', protect, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: 'Teks tidak boleh kosong' });

  try {
    const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'meta-llama/Llama-3.1-8B-Instruct', // ✅ model stabil dan tersedia
        messages: [
          {
            role: 'system',
            content:
              'Kamu adalah asisten motivasi Islami yang lembut, positif, dan penuh kasih. Jawabanmu harus memotivasi pengguna agar tetap semangat memperbaiki diri.',
          },
          {
            role: 'user',
            content: text,
          },
        ],
      }),
    });

    const data = await response.json();

    // ❌ Jika Hugging Face return error
    if (data.error) {
      console.error('Hugging Face API Error:', data.error);
      return res.status(500).json({ error: data.error });
    }

    // ✅ Ambil jawaban dari AI
    const aiResponse = data?.choices?.[0]?.message?.content || 'Tidak ada respons dari model.';

    // ✅ Simpan ke MongoDB
    const chat = await Chat.create({
      user: req.user._id,
      question: text,
      answer: aiResponse,
    });

    res.json({ aiResponse, chat });
  } catch (error) {
    console.error('Server AI error:', error.message);
    res.status(500).json({
      message: 'Gagal menghubungi server AI.',
      error: error.message,
    });
  }
});

// ✅ Hapus semua chat user
router.delete('/', protect, async (req, res) => {
  await Chat.deleteMany({ user: req.user._id });
  res.json({ message: 'Semua chat dihapus' });
});

export default router;
