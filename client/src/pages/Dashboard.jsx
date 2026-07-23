import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import DashboardCards from "../components/dashboard/DashboardCards";
import RecentNotes from "../components/dashboard/RecentNotes";

function Dashboard() {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-8">
          <DashboardCards />
          <RecentNotes />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;