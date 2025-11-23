import Journal from '../models/Journal.js';

// GET semua jurnal user
export const getJournals = async (req, res) => {
  try {
    const journals = await Journal.find({ user: req.user._id }).sort({ date: -1 });
    res.json(journals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST tambah jurnal baru
export const createJournal = async (req, res) => {
  try {
    const { text } = req.body;
    const newJournal = await Journal.create({ user: req.user._id, text });
    res.status(201).json(newJournal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE jurnal milik user
export const deleteJournal = async (req, res) => {
  try {
    const journal = await Journal.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!journal) return res.status(404).json({ message: 'Jurnal tidak ditemukan' });

    res.json({ message: 'Jurnal dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
