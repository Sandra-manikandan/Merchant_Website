import { Link, useLocation } from "react-router-dom";
import "./AdminNavbar.css";

function AdminNavbar() {
  const location = useLocation();

  const menuItems = [
    { path: "/admin/Dashboard", label: "Dashboard" },
    { path: "/admin/ManageProducts", label: "Manage Products" },
    { path: "/admin/ManageOrders", label: "Orders" },
    { path: "/admin/UpdatePrice", label: "Price Modifier" },
    { path: "/admin/UpdateStock", label: "Stock Manager" },
  ];

  return (
    <nav className="admin-navbar">
      <h2 className="admin-logo">
        MMK Merchant
      </h2>

      <div className="admin-nav-links">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={isActive ? "active-admin-link" : ""}
            >
              {item.label}
            </Link>
          );
        })}
        {/* Profile Link matching the Customer Navbar layout rule exactly */}
        <Link to="/profile" className="admin-profile-tab">Profile</Link>
      </div>
    </nav>
  );
}

export default AdminNavbar;