import { NavLink, Outlet, useNavigate } from "react-router-dom";
import LanguageSwitcher from "../src/localization/LanguageSwitcher";
import ProfileDropdown from "../components/ProfileDropdown";
import NotificationBell from "../components/NotificationBell";
import "./worker.css";

function WorkerLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <div className="worker-layout">
      <aside className="worker-sidebar">
        <h2>🌱 FarmConnect</h2>
        <p>Worker Panel</p>

        <nav>
          <NavLink to="/worker/dashboard">Dashboard</NavLink>
          <NavLink to="/worker/jobs">Available Jobs</NavLink>
          <NavLink to="/worker/tasks">My Tasks</NavLink>
          <NavLink to="/worker/profile">My Profile</NavLink>
        </nav>

        <button className="worker-logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="worker-main">
        <header className="worker-header">
          <h2>Worker Dashboard</h2>
          <LanguageSwitcher />
          <div className="dashboard-header-actions">
            <NotificationBell />
            <ProfileDropdown profilePath="/worker/profile" onLogout={handleLogout} />
          </div>
        </header>

        <div className="worker-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default WorkerLayout;