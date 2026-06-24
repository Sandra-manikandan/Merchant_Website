import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Toast from "../components/Toast"; // Make sure path points to your Toast file
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // Custom Toast State Engine
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("userEmail", data.email); // Cache the email record for your checkout queries

        // Trigger gorgeous success toast banner
        setToast({
          show: true,
          message: "Authorization granted. Initializing merchant session...",
          type: "success"
        });

        // Add minimal delay wrapper so user can actually enjoy the luxury toast animation
        setTimeout(() => {
          if (data.role === "admin") {
            navigate("/admin/Dashboard");
          } else {
            navigate("/profile");
          }
        }, 1200);

      } else {
        setToast({
          show: true,
          message: data.message || "Invalid credentials. Authorization denied.",
          type: "error"
        });
      }
    } catch (error) {
      console.error("Backend Connection Error:", error);
      setToast({
        show: true,
        message: "Connection refused. Verify your Spring Boot service layers are initialized.",
        type: "error"
      });
    }
  };

  return (
    <div className="netflix-login-page">
      <div className="login-portal-card">
        <h1 className="login-title">Login</h1>

        <form onSubmit={handleLogin} className="login-form">
          
          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="login-input"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="login-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-submit-btn">
            Access Account
          </button>
          
        </form>

        <div className="login-footer-redirect">
          <span>New to the system?</span>{" "}
          <Link to="/register" className="register-redirect-link">
            Register Here
          </Link>
        </div>
      </div>

      {/* Floating UI Notification Overlays */}
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })} 
        />
      )}
    </div>
  );
}

export default Login;