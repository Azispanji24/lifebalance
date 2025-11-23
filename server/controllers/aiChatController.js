import AIChat from '../models/AIChat.js';

// GET semua riwayat chat user
export const getChats = async (req, res) => {
  try {
    const chats = await AIChat.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST tambah chat baru
export const saveChat = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const newChat = await AIChat.create({ user: req.user._id, question, answer });
    res.status(201).json(newChat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE semua chat user
export const clearChats = async (req, res) => {
  try {
    await AIChat.deleteMany({ user: req.user._id });
    res.json({ message: 'Semua chat dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
