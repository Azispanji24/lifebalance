import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useAuth } from "../context/AuthContext";

export default function TodoList() {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [deadline, setDeadline] = useState("");
  const [reminderShown, setReminderShown] = useState(false); // ✅ agar reminder hanya muncul sekali

  const colors = ["#FFADAD", "#FFD6A5", "#FDFFB6", "#9BF6FF"];

  // ✅ Ambil semua todo
  useEffect(() => {
    if (!user?.token) return;
    axios
      .get("http://127.0.0.1:5000/api/todos", {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then((res) => {
        setTodos(res.data);
        // Hanya cek reminder jika belum pernah ditampilkan sejak login
        if (!reminderShown) {
          checkUpcomingDeadlines(res.data);
          setReminderShown(true); // tandai sudah muncul
        }
      })
      .catch((err) => console.error("❌ Gagal fetch todos:", err));
  }, [user]);

  // ✅ Tambah todo baru
  const addTodo = async () => {
    if (!newTodo.trim() || !deadline) {
      Swal.fire("Oops!", "Isi teks dan deadline tugas dulu ya!", "warning");
      return;
    }

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/todos",
        { text: newTodo, deadline },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setTodos([...todos, res.data]);
      setNewTodo("");
      setDeadline("");

      Swal.fire({
        title: "Tugas berhasil ditambahkan!",
        text: `Deadline: ${new Date(res.data.deadline).toLocaleDateString("id-ID")}`,
        icon: "success",
        confirmButtonText: "Siap!",
        timer: 2500,
        timerProgressBar: true,
      });
    } catch (err) {
      console.error("❌ Gagal tambah todo:", err);
      Swal.fire("Gagal", "Terjadi kesalahan saat menambah tugas", "error");
    }
  };

  // ✅ Toggle status selesai
  const toggleComplete = async (id, completed) => {
    try {
      await axios.put(
        `http://127.0.0.1:5000/api/todos/${id}`,
        { completed: !completed },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setTodos(
        todos.map((t) =>
          t._id === id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch (err) {
      console.error("❌ Gagal update todo:", err);
    }
  };

  // ✅ Hapus todo
  const deleteTodo = async (id) => {
    const confirm = await Swal.fire({
      title: "Yakin hapus?",
      text: "Tugas ini akan hilang selamanya",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    });
    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`http://127.0.0.1:5000/api/todos/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setTodos(todos.filter((t) => t._id !== id));
      Swal.fire("Terhapus!", "Tugasmu telah dihapus", "success");
    } catch (err) {
      console.error("❌ Gagal hapus todo:", err);
    }
  };

  // ✅ Reminder hanya muncul sekali dan hanya untuk tugas belum selesai
  const checkUpcomingDeadlines = (list) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const tasksTomorrow = list.filter((t) => {
      if (t.completed) return false; // jangan ingatkan yang sudah selesai
      const taskDate = new Date(t.deadline);
      return (
        taskDate.getFullYear() === tomorrow.getFullYear() &&
        taskDate.getMonth() === tomorrow.getMonth() &&
        taskDate.getDate() === tomorrow.getDate()
      );
    });

    if (tasksTomorrow.length > 0) {
      Swal.fire({
        title: "⏰ Reminder!",
        html: `Kamu punya <b>${tasksTomorrow.length}</b> tugas yang deadline-nya besok:<br><br>${tasksTomorrow
          .map((t) => `• ${t.text}`)
          .join("<br>")}`,
        icon: "info",
        confirmButtonText: "Oke, siap!",
      });
    }
  };

  return (
  <div className="bg-white rounded-2xl p-6 w-full max-w-4xl mx-auto shadow-lg">
    <h1 className="text-2xl font-bold mb-4 text-gray-800">Daftar Tugas</h1>

    <div className="flex flex-col sm:flex-row gap-2 mb-4">
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Tulis tugas..."
        className="flex-1 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        className="p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={addTodo}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
      >
        Tambah
      </button>
    </div>

    <ul className="space-y-3">
      {todos.map((todo) => {
        const today = new Date();
        const deadlineDate = new Date(todo.deadline);
        const diffTime = deadlineDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        let bgColor = "white";
        if (diffDays <= 1) bgColor = "#ffb3b3";
        else if (diffDays === 2) bgColor = "#FFD580";
        else if (diffDays === 3) bgColor = "#FFF9B1";
        else if (diffDays > 3) bgColor = "#ffffff";
        else if (diffDays < 0) bgColor = "#d3d3d3";

        return (
          <li
            key={todo._id}
            className="flex justify-between items-center p-3 rounded-lg shadow"
            style={{
              backgroundColor: bgColor,
              textDecoration: todo.completed ? "line-through" : "none",
              opacity: todo.completed ? 0.6 : 1,
            }}
          >
            <div
              className="cursor-pointer"
              onClick={() => toggleComplete(todo._id, todo.completed)}
            >
              <p className="font-medium">{todo.text}</p>
              <p className="text-sm text-gray-700">
                📅 Deadline:{" "}
                {new Date(todo.deadline).toLocaleDateString("id-ID")}
              </p>
              <p className="text-xs text-gray-600">
                {diffDays < 0
                  ? "⏰ Sudah lewat deadline!"
                  : `Sisa ${diffDays} hari`}
              </p>
            </div>

            <button
              onClick={() => deleteTodo(todo._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-lg text-sm"
            >
              Hapus
            </button>
          </li>
        );
      })}
    </ul>
  </div>
);

}
