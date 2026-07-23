import { FaBell, FaUserCircle } from "react-icons/fa";

function Topbar() {
  return (
    <header className="flex justify-between items-center bg-white shadow px-8 py-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h2>
        <p className="text-gray-500">
          Welcome back! Ready to study today?
        </p>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative">
          <FaBell className="text-2xl text-gray-600 hover:text-blue-600 transition" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>
        </button>

        <div className="flex items-center gap-2">
          <FaUserCircle className="text-4xl text-blue-600" />
          <span className="font-medium">Niha</span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;