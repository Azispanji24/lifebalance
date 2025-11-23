import { useState, useEffect } from "react";
import { getAuthHeader } from "../utils/getAuthHeader";

export default function AIChat() {
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [chats, setChats] = useState([]);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/aichat", {
        headers: { ...getAuthHeader() },
      });
      const data = await res.json();
      setChats(data);
    } catch (err) {
      console.error("Error mengambil chat:", err);
    }
  };

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("http://localhost:5000/api/aichat/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getAuthHeader() },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();
      setResponse(data.aiResponse);
      setText("");
      fetchChats();
    } catch (err) {
      console.error("Error:", err);
      setResponse("⚠️ Gagal menghubungi server AI.");
    } finally {
      setLoading(false);
    }
  };

  const deleteChat = async (id) => {
    await fetch(`http://localhost:5000/api/aichat/${id}`, {
      method: "DELETE",
      headers: { ...getAuthHeader() },
    });
    fetchChats();
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-2xl">
      <h2 className="text-xl font-bold mb-4 text-center">Chat Motivasi AI</h2>

      <textarea
        className="w-full border border-gray-300 rounded-lg p-3"
        rows="4"
        placeholder="Tulis perasaanmu..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-lg mt-3"
      >
        {loading ? "Menganalisis..." : "Analisis AI"}
      </button>

      {response && (
        <div className="mt-4 p-3 border border-blue-200 rounded-lg bg-blue-50 relative">
          <button
            onClick={() => setResponse("")}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold"
          >
            ✕
          </button>
          <p className="text-gray-800 whitespace-pre-wrap">{response}</p>
        </div>
      )}

      <div className="mt-6">
        <h3 className="font-semibold mb-2 text-gray-700">Riwayat Chat</h3>
        {chats.length === 0 ? (
          <p className="text-gray-500">Belum ada chat</p>
        ) : (
          <ul className="space-y-3">
            {chats.map((chat) => (
              <li
                key={chat._id}
                className="border rounded-lg p-3 bg-gray-50 relative"
              >
                <button
                  onClick={() => deleteChat(chat._id)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold"
                >
                  ✕
                </button>
                <div className="text-sm text-gray-500 mb-1">
                  {new Date(chat.createdAt).toLocaleString()}
                </div>
                <p className="font-medium text-gray-800">{chat.question}</p>
                <p className="text-gray-600 mt-1 italic">{chat.answer}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
