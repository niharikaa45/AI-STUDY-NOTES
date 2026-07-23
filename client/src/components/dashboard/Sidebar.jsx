import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUpload,
  FaStickyNote,
  FaBrain,
  FaQuestionCircle,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const menuItems = [
  { icon: <FaHome />, label: "Dashboard", path: "/dashboard" },
  { icon: <FaUpload />, label: "Upload Notes", path: "/upload" },
  { icon: <FaStickyNote />, label: "My Notes", path: "/notes" },
  { icon: <FaBrain />, label: "Flashcards", path: "/flashcards" },
  { icon: <FaQuestionCircle />, label: "Quiz", path: "/quiz" },
  { icon: <FaCog />, label: "Settings", path: "/settings" },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">AI Study Notes</h1>

      <nav className="space-y-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition"
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button className="mt-10 flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition">
        <FaSignOutAlt />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;