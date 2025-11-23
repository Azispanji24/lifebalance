import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  color: { type: String, default: '#4ADE80' }, // warna per habit
  weekStart: { type: Date, required: true }, // awal minggu (misal: Senin)
  progress: {
    type: [Boolean],
    default: [false, false, false, false, false, false, false],
  },
});

const Habit = mongoose.model('Habit', habitSchema);
export default Habit;
