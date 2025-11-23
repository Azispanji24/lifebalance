import Habit from '../models/Habit.js';
import { startOfWeek } from 'date-fns';

// GET semua habit milik user untuk minggu tertentu
export const getHabits = async (req, res) => {
  try {
    const { weekStart } = req.query;
    const start = new Date(weekStart);
    const habits = await Habit.find({ user: req.user._id, weekStart: start });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST buat habit baru untuk minggu berjalan
export const createHabit = async (req, res) => {
  try {
    const { title, color, weekStart } = req.body;
    const habit = await Habit.create({
      user: req.user._id,
      title,
      color,
      weekStart: new Date(weekStart),
    });
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT update progres habit
export const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });
    if (!habit) return res.status(404).json({ message: 'Habit tidak ditemukan' });

    habit.progress = req.body.progress ?? habit.progress;
    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE habit
export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!habit) return res.status(404).json({ message: 'Habit tidak ditemukan' });
    res.json({ message: 'Habit dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
