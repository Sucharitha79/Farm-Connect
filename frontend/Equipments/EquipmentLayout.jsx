import { NavLink, Outlet, useNavigate } from "react-router-dom";
import LanguageSwitcher from "../src/localization/LanguageSwitcher";
import ProfileDropdown from "../components/ProfileDropdown";
import NotificationBell from "../components/NotificationBell";
import "./equipment.css";

function EquipmentLayout() {
  const navigate = useNavigate();
  const isEquipmentOwner = (() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser") || "{}").role === "equipment_owner";
    } catch {
      return false;
    }
  })();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("authToken");
    navigate("/login", { replace: true });
  };

  return (
    <div className="equipment-layout">
      <aside className="equipment-sidebar">
        <h2>🚜 FarmConnect</h2>
        <p>Equipment Marketplace</p>

        <nav>
          <NavLink to="/equipment/dashboard">Dashboard</NavLink>
          <NavLink to="/equipment/available">Available Equipment</NavLink>
          <NavLink to="/equipment/add">Add Equipment</NavLink>
          <NavLink to="/equipment/my-equipment">My Listings</NavLink>
          {isEquipmentOwner && <NavLink to="/equipment/profile">Profile</NavLink>}
        </nav>

        <button
          className="equipment-home"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      <main className="equipment-main">
        <header className="equipment-header">
          <h2>Equipment Marketplace</h2>
          <LanguageSwitcher />
          <div className="dashboard-header-actions">
            <NotificationBell />
            {isEquipmentOwner && (
              <ProfileDropdown profilePath="/equipment/profile" onLogout={handleLogout} />
            )}
          </div>
        </header>

        <div className="equipment-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default EquipmentLayout;