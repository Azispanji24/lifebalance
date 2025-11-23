import Todo from '../models/Todo.js';

// ✅ GET semua todo milik user login
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ deadline: 1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ POST tambah todo baru
export const createTodo = async (req, res) => {
  try {
    const { text, deadline } = req.body;
    const todo = await Todo.create({ user: req.user._id, text, deadline });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ PUT toggle selesai / belum
export const toggleTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: 'Todo tidak ditemukan' });

    todo.completed = !todo.completed;
    await todo.save();

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ DELETE todo milik user
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!todo) return res.status(404).json({ message: 'Todo tidak ditemukan' });

    res.json({ message: 'Todo dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
