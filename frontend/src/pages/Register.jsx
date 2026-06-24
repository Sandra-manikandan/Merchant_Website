import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Toast from "../components/Toast"; // Make sure path points to your Toast file
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer", 
  });

  // Custom Toast State Engine
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const data = await response.json();

      if (response.ok) {
        setToast({
          show: true,
          message: "Registration profile committed successfully! Redirecting...",
          type: "success"
        });

        // Smooth transition to entry portal
        setTimeout(() => {
          navigate("/login");
        }, 1200);

      } else {
        setToast({
          show: true,
          message: data.message || "Profile creation failed. Check data parameters.",
          type: "error"
        });
      }
    } catch (error) {
      console.error("Backend Connection Error:", error);
      setToast({
        show: true,
        message: "Network exception encountered. Gateway to registry is offline.",
        type: "error"
      });
    }
  };

  return (
    <div className="netflix-register-page">
      <div className="register-portal-card">
        <h1 className="register-title">Register</h1>

        <form onSubmit={handleRegister} className="register-form">
          
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input
              type="text"
              className="register-input"
              placeholder="John Doe"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="register-input"
              placeholder="name@example.com"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Account Role</label>
            <select
              className="register-select"
              value={user.role}
              onChange={(e) => setUser({ ...user, role: e.target.value })}
            >
              <option value="customer">Customer</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="register-input"
              placeholder="••••••••"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="register-submit-btn">
            Create Account
          </button>
          
        </form>

        <div className="register-footer-redirect" style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.88rem', color: 'rgba(247, 244, 240, 0.6)' }}>
          <span>Already registered?</span>{" "}
          <Link to="/login" style={{ color: '#ebdcb9', textDecoration: 'none', fontWeight: '600', marginLeft: '4px' }}>
            Login Here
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

export default Register;