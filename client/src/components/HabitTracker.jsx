// import { useState, useEffect } from "react";
// import { getAuthHeader } from "../utils/getAuthHeader";
// import { format, startOfWeek, addWeeks, eachDayOfInterval, endOfWeek } from "date-fns";
// import Swal from "sweetalert2";

// export default function HabitTracker() {
//   const [habits, setHabits] = useState([]);
//   const [habitName, setHabitName] = useState("");
//   const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 })); // Senin
//   const [loading, setLoading] = useState(true);
//   const [reminderShown, setReminderShown] = useState(false);

//   // Ambil data habit setiap kali minggu berubah
//   useEffect(() => {
//     fetchHabits();
//   }, [weekStart]);

//   const fetchHabits = async () => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/api/habits?weekStart=${weekStart.toISOString()}`,
//         { headers: { ...getAuthHeader() } }
//       );
//       const data = await res.json();
//       setHabits(data);
//       setLoading(false);

//       // 🔔 Reminder hanya sekali setelah login
//       if (!reminderShown && !localStorage.getItem("habitReminderShown")) {
//         const incomplete = data.filter((h) => h.progress.some((p) => !p));
//         if (incomplete.length > 0) {
//           Swal.fire({
//             title: "💪 Tetap semangat!",
//             text: `Ada ${incomplete.length} kebiasaan yang belum selesai minggu ini.`,
//             icon: "info",
//             confirmButtonText: "Siap lanjut!",
//             timer: 3000,
//           });
//           setReminderShown(true);
//           localStorage.setItem("habitReminderShown", "true");
//         }
//       }
//     } catch (err) {
//       console.error("Error fetching habits:", err);
//     }
//   };

//   // Tambah habit baru
//   const addHabit = async (e) => {
//     e.preventDefault();
//     if (!habitName.trim()) return;
//     const color = getRandomColor();

//     const res = await fetch("http://localhost:5000/api/habits", {
//       method: "POST",
//       headers: { "Content-Type": "application/json", ...getAuthHeader() },
//       body: JSON.stringify({ title: habitName, color, weekStart }),
//     });
//     const newHabit = await res.json();
//     setHabits([...habits, newHabit]);
//     setHabitName("");
//   };

//   // Toggle hari
//   const toggleDay = async (habitId, dayIndex) => {
//     const habit = habits.find((h) => h._id === habitId);
//     const newProgress = habit.progress.map((p, i) => (i === dayIndex ? !p : p));

//     const res = await fetch(`http://localhost:5000/api/habits/${habitId}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json", ...getAuthHeader() },
//       body: JSON.stringify({ progress: newProgress }),
//     });
//     const updated = await res.json();
//     setHabits(habits.map((h) => (h._id === habitId ? updated : h)));
//   };

//   // Hapus habit
//   const deleteHabit = async (id) => {
//     const confirm = await Swal.fire({
//       title: "Hapus kebiasaan ini?",
//       text: "Data kebiasaan akan hilang permanen.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Ya, hapus",
//       cancelButtonText: "Batal",
//     });
//     if (!confirm.isConfirmed) return;

//     await fetch(`http://localhost:5000/api/habits/${id}`, {
//       method: "DELETE",
//       headers: { "Content-Type": "application/json", ...getAuthHeader() },
//     });
//     setHabits(habits.filter((h) => h._id !== id));

//     Swal.fire({
//       title: "Terhapus!",
//       text: "Kebiasaan telah dihapus.",
//       icon: "success",
//       timer: 2000,
//       showConfirmButton: false,
//     });
//   };

//   // Fungsi bantu
//   const getRandomColor = () => {
//     const colors = ["#60A5FA", "#34D399", "#FBBF24", "#F87171"];
//     return colors[Math.floor(Math.random() * colors.length)];
//   };

//   const nextWeek = () => setWeekStart(addWeeks(weekStart, 1));
//   const prevWeek = () => setWeekStart(addWeeks(weekStart, -1));

//   const weekDays = eachDayOfInterval({
//     start: weekStart,
//     end: endOfWeek(weekStart, { weekStartsOn: 1 }),
//   });

//   if (loading) return <p>Loading...</p>;

//   // === UI ===
//   return (
//     <div className="bg-white text-black rounded-2xl p-6 w-full max-w-5xl mx-auto shadow-lg">
//       <div className="flex justify-between items-center mb-6">
//         <button onClick={prevWeek} className="text-2xl hover:text-gray-600 transition-colors">
//           ←
//         </button>
//         <h2 className="text-lg font-semibold">
//           {format(weekStart, "MMM d")} –{" "}
//           {format(endOfWeek(weekStart, { weekStartsOn: 1 }), "MMM d, yyyy")}
//         </h2>
//         <button onClick={nextWeek} className="text-2xl hover:text-gray-600 transition-colors">
//           →
//         </button>
//       </div>

//       <form onSubmit={addHabit} className="flex gap-2 mb-4">
//         <input
//           type="text"
//           placeholder="Tambahkan kebiasaan..."
//           value={habitName}
//           onChange={(e) => setHabitName(e.target.value)}
//           className="flex-1 border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//         />
//         <button
//           type="submit"
//           className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
//         >
//           + Track My Habit
//         </button>
//       </form>

//       <div className="overflow-x-auto">
//         <table className="w-full text-center border-collapse">
//           <thead>
//             <tr>
//               <th className="p-2 text-left">Habit</th>
//               {weekDays.map((day) => (
//                 <th key={day} className="p-2">
//                   {format(day, "EEE")}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {habits.map((habit) => (
// <tr key={habit._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
//                 <td className="font-semibold p-2 flex items-center gap-3">
//                   {/* Warna habit */}
//                   <span
//                     className="w-3 h-3 rounded-full"
//                     style={{ backgroundColor: habit.color }}
//                   ></span>
//                   {/* Nama habit */}
//                   <span className="flex-1">{habit.title}</span>
//                   {/* Tombol hapus */}
//                   <button
//                     onClick={() => deleteHabit(habit._id)}
//                     className="text-red-500 hover:text-red-700 text-sm font-bold"
//                   >
//                     ✕
//                   </button>
//                 </td>

//                 {/* Hari-hari dalam minggu */}
//                 {weekDays.map((_, i) => (
//                   <td key={i} className="p-2">
//                     <button
//                       onClick={() => toggleDay(habit._id, i)}
//                       className={`w-7 h-7 rounded-full transition focus:outline-none ${
//                         habit.progress[i]
//                           ? ""
//                           : "border border-gray-300"
//                       }`}
//                       style={{
//                         backgroundColor: habit.progress[i]
//                           ? habit.color
//                           : "transparent",
//                       }}
//                       aria-pressed={habit.progress[i]}
//                       aria-label={`Toggle ${habit.title} on day ${i + 1}`}
//                     />
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { getAuthHeader } from "../utils/getAuthHeader";
import { format, startOfWeek, addWeeks, eachDayOfInterval, endOfWeek } from "date-fns";
import Swal from "sweetalert2";

export default function HabitTracker() {
  const [habits, setHabits] = useState([]);
  const [habitName, setHabitName] = useState("");
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 })); // Senin
  const [loading, setLoading] = useState(true);
  const [reminderShown, setReminderShown] = useState(false);

  useEffect(() => {
    fetchHabits();
  }, [weekStart]);

  const fetchHabits = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/habits?weekStart=${weekStart.toISOString()}`,
        { headers: { ...getAuthHeader() } }
      );
      const data = await res.json();
      setHabits(data);
      setLoading(false);

      if (!reminderShown && !localStorage.getItem("habitReminderShown")) {
        const incomplete = data.filter((h) => h.progress.some((p) => !p));
        if (incomplete.length > 0) {
          Swal.fire({
            title: "💪 Keep going!",
            text: `You have ${incomplete.length} habits incomplete this week.`,
            icon: "info",
            confirmButtonText: "Got it!",
            timer: 3000,
          });
          setReminderShown(true);
          localStorage.setItem("habitReminderShown", "true");
        }
      }
    } catch (err) {
      console.error("Error fetching habits:", err);
    }
  };

  const addHabit = async (e) => {
    e.preventDefault();
    if (!habitName.trim()) return;
    const color = getRandomColor();

    const res = await fetch("http://localhost:5000/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify({ title: habitName, color, weekStart }),
    });
    const newHabit = await res.json();
    setHabits([...habits, newHabit]);
    setHabitName("");
  };

  const toggleDay = async (habitId, dayIndex) => {
    const habit = habits.find((h) => h._id === habitId);
    const newProgress = habit.progress.map((p, i) => (i === dayIndex ? !p : p));

    const res = await fetch(`http://localhost:5000/api/habits/${habitId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify({ progress: newProgress }),
    });
    const updated = await res.json();
    setHabits(habits.map((h) => (h._id === habitId ? updated : h)));
  };

  const deleteHabit = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete this habit?",
      text: "This habit will be removed permanently.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    });
    if (!confirm.isConfirmed) return;

    await fetch(`http://localhost:5000/api/habits/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
    });
    setHabits(habits.filter((h) => h._id !== id));

    Swal.fire({
      title: "Deleted!",
      text: "The habit has been deleted.",
      icon: "success",
      timer: 2000,
      showConfirmButton: false,
    });
  };

  const getRandomColor = () => {
    const colors = ["#60A5FA", "#34D399", "#FBBF24", "#F87171"];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const nextWeek = () => setWeekStart(addWeeks(weekStart, 1));
  const prevWeek = () => setWeekStart(addWeeks(weekStart, -1));

  const weekDays = eachDayOfInterval({
    start: weekStart,
    end: endOfWeek(weekStart, { weekStartsOn: 1 }),
  });

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white rounded-2xl p-6 w-full max-w-7xl mx-auto shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <button onClick={prevWeek} className="text-2xl hover:text-gray-100 transition-colors sm:text-lg">
          ←
        </button>
        <h2 className="text-lg font-semibold sm:text-sm">
          {format(weekStart, "MMM d")} –{" "}
          {format(endOfWeek(weekStart, { weekStartsOn: 1 }), "MMM d, yyyy")}
        </h2>
        <button onClick={nextWeek} className="text-2xl hover:text-gray-100 transition-colors sm:text-lg">
          →
        </button>
      </div>

      <form onSubmit={addHabit} className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          placeholder="Add your habit..."
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
          className="flex-1 p-2 mb-2 sm:mb-0 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
        />
        <button
          type="submit"
          className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
        >
          + Track Habit
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse sm:table-auto">
          <thead>
            <tr>
              <th className="p-2 text-left text-teal-100">Habit</th>
              {weekDays.map((day) => (
                <th key={day} className="p-2 text-teal-100">
                  {format(day, "EEE")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <tr key={habit._id} className="border-b border-gray-200 hover:bg-teal-700 transition">
                <td className="font-semibold p-2 flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: habit.color }}
                  ></span>
                  <span className="flex-1">{habit.title}</span>
                  <button
                    onClick={() => deleteHabit(habit._id)}
                    className="text-red-500 hover:text-red-700 text-sm font-bold"
                  >
                    ✕
                  </button>
                </td>

                {weekDays.map((_, i) => (
                  <td key={i} className="p-2">
                    <button
                      onClick={() => toggleDay(habit._id, i)}
                      className={`w-7 h-7 rounded-full transition focus:outline-none ${
                        habit.progress[i] ? "bg-teal-400" : "border border-gray-300"
                      }`}
                      aria-pressed={habit.progress[i]}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
