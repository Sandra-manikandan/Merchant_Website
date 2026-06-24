import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminNavbar from "./components/AdminNavbar"; 
import AppRoutes from "./routes/AppRoutes";

function App() {
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);

  // Determine if the user is currently on an authentication page
  const currentPath = location.pathname.toLowerCase();
  const isAuthPage = currentPath === "/login" || currentPath === "/register";

  useEffect(() => {
    // Strategy A: Check your authentication/localStorage key
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const structuralAdminCheck = user.role === "admin";

    // Strategy B: Fallback check based on the URL path itself
    const urlAdminCheck = location.pathname.startsWith("/admin");

    // If either condition is met, treat as admin layout
    setIsAdmin(structuralAdminCheck || urlAdminCheck);
  }, [location.pathname]); // Re-evaluate every time the page URL changes

  return (
    <>
      {/* 
        Conditional Rendering Logic: 
        If it's an Auth page (Login/Register), don't display any navbars.
        Otherwise, show Admin or Customer Navbar depending on role/URL state.
      */}
      {!isAuthPage && (isAdmin ? <AdminNavbar /> : <Navbar />)}
      
      {/* Application Routing Entry Engine */}
      <AppRoutes />
    </>
  );
}

export default App;