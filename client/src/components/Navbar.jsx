// import { Link, useLocation } from "react-router-dom";

// export default function Navbar() {
//   const location = useLocation();

//   const linkClass = (path) =>
//     `px-2 py-2 rounded-lg font-medium transition ${
//       location.pathname === path
//         ? "bg-gray-100 text-dark"
//         : "text-dark-700 hover:underline underline-offset-6 decoration-white"
//     }`;

//   return (
//   <nav className="flex items-center justify-between bg-gray-200 shadow-md px-7 py-3 mb-6 rounded-xl">
//     {/* Nama Website di kiri */}
//     <div className="text-xl font-bold text-gray-800">
//       LIFEBALANCE
//     </div>

//     {/* Link navigasi di kanan */}
//     <div className="flex gap-3">
//       <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
//       <Link to="/habit" className={linkClass("/habit")}>Habit Tracker</Link>
//       <Link to="/journal" className={linkClass("/journal")}>Journal</Link>
//       <Link to="/ai" className={linkClass("/ai")}>AI Chat</Link>
//     </div>
//   </nav>
// );

// }


// import { Link, useLocation } from "react-router-dom";

// export default function Navbar() {
//   const location = useLocation();

//   const linkClass = (path) =>
//     `px-4 py-2 rounded-lg font-medium transition-all ease-in-out duration-300 ${
//       location.pathname === path
//         ? "bg-teal-600 text-white"
//         : "text-teal-300 hover:bg-teal-500 hover:text-white hover:underline underline-offset-6 decoration-white"
//     }`;

//   return (
//     <nav className="flex items-center justify-between bg-gradient-to-r from-teal-500 to-green-600 shadow-md px-7 py-3 mb-6 rounded-xl">
//       {/* Website Name */}
//       <div className="text-xl font-bold text-white">
//         LIFEBALANCE
//       </div>

//       {/* Navigation Links */}
//       <div className="flex gap-4">
//         <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
//         <Link to="/habit" className={linkClass("/habit")}>Habit Tracker</Link>
//         <Link to="/journal" className={linkClass("/journal")}>Journal</Link>
//         <Link to="/ai" className={linkClass("/ai")}>AI Chat</Link>
//       </div>
//     </nav>
//   );
// }


import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // state for mobile menu

  const linkClass = (path) =>
    `px-4 py-2 rounded-lg font-medium transition-all ease-in-out duration-300 ${
      location.pathname === path
        ? "bg-teal-600 text-white"
        : "text-teal-300 hover:bg-teal-500 hover:text-white hover:underline underline-offset-6 decoration-white"
    }`;

  return (
    <div>
      <nav className="flex items-center justify-between bg-gradient-to-r from-teal-500 to-green-600 shadow-md px-7 py-3 mb-6 rounded-xl">
        {/* Website Name */}
        <div className="text-xl font-bold text-white">
          LIFEBALANCE
        </div>

        {/* Toggle Button for Mobile */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex gap-8 items-center">
          <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
          <Link to="/habit" className={linkClass("/habit")}>Habit Tracker</Link>
          <Link to="/journal" className={linkClass("/journal")}>Journal</Link>
          <Link to="/ai" className={linkClass("/ai")}>AI Chat</Link>
        </div>
      </nav>

      {/* Mobile Navigation Links (below the navbar) */}
      {isMenuOpen && (
        <div className="lg:hidden bg-gradient-to-r from-teal-500 to-green-600 shadow-md rounded-xl px-7 py-3 mb-6 mt-2">
          <div className="flex flex-col gap-4 items-center">
            <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
            <Link to="/habit" className={linkClass("/habit")}>Habit Tracker</Link>
            <Link to="/journal" className={linkClass("/journal")}>Journal</Link>
            <Link to="/ai" className={linkClass("/ai")}>AI Chat</Link>
          </div>
        </div>
      )}
    </div>
  );
}
