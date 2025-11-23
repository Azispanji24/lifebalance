import { useState, useEffect } from "react";
import axios from "axios";

export default function Journal() {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const user = JSON.parse(localStorage.getItem("user")); // ambil user + token

  // 🟢 Ambil semua entri jurnal user dari MongoDB
  useEffect(() => {
    if (!user) return;
    axios
      .get("http://localhost:5000/api/journal", {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then((res) => setEntries(res.data))
      .catch((err) => console.error("Gagal mengambil jurnal:", err));
  }, [user]);

  // 📝 Tambah entri baru
  const addEntry = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await axios.post(
        "http://localhost:5000/api/journal",
        { text },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setEntries([res.data, ...entries]);
      setText("");
      setAiResponse("");
    } catch (err) {
      console.error("Gagal menambah jurnal:", err);
    }
  };

  // ❌ Hapus entri
  const deleteEntry = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/journal/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setEntries(entries.filter((e) => e._id !== id));
    } catch (err) {
      console.error("Gagal menghapus jurnal:", err);
    }
  };

  // 🤖 Analisis dengan AI
  const analyzeWithAI = async (entryText) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/aichat/analyze",
        { text: entryText },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setAiResponse(res.data.aiResponse);
    } catch (err) {
      console.error("AI Error:", err);
      setAiResponse("Maaf, Analisis AI tidak tersedia saat ini.");
    }
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
        Jurnal Harian
      </h2>

      {/* Form Tambah Entri */}
      <form onSubmit={addEntry} className="flex flex-col gap-3 mb-4">
        <textarea
          rows="4"
          placeholder="Tulis refleksi harianmu di sini..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border rounded-lg p-3 focus:outline-blue-400 resize-none"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Simpan
          </button>
          {text && (
            <button
              type="button"
              onClick={() => analyzeWithAI(text)}
              className="flex-1 bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600"
            >
              Analisis AI 🤖
            </button>
          )}
        </div>
      </form>

      {/* Hasil Analisis AI */}
      {aiResponse && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4 relative">
          <button
            onClick={() => setAiResponse("")}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold"
          >
            ✕
          </button>
          <p className="text-sm text-gray-700 italic">{aiResponse}</p>
        </div>
      )}

      {/* Daftar Entri */}
      <div className="space-y-3">
        {entries.length === 0 && (
          <p className="text-gray-500">Belum ada entri jurnal</p>
        )}
        {entries.map((entry) => (
          <div
            key={entry._id}
            className="border p-3 rounded-lg bg-gray-50 shadow-sm relative"
          >
            <button
              onClick={() => deleteEntry(entry._id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold"
            >
              ✕
            </button>
            <div className="text-sm text-gray-500 mb-1">
              {new Date(entry.date).toLocaleString("id-ID")}
            </div>
            <p className="text-gray-800">{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
