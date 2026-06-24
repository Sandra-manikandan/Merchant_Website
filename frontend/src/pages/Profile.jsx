import { Link, useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("loggedIn");
  const user = JSON.parse(localStorage.getItem("user")) || { name: "Guest User", email: "-" };

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  // Extract initials cleanly for profile circle iconography placeholder 
  const getInitials = (nameString) => {
    if (!nameString) return "U";
    return nameString.split(" ").map(word => word[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <div className="netflix-profile-page">
      <div className="profile-portal-card">
        
        {!isLoggedIn ? (
          /* --- Logged Out View Portal Context --- */
          <>
            <h1 className="profile-title">Profile</h1>
            <p className="profile-prompt-text">Please unlock access authentication to look up profile items.</p>
            
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button className="profile-primary-btn">Login Account</button>
            </Link>
            
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button className="profile-secondary-btn">Register</button>
            </Link>
          </>
        ) : (
          /* --- Verified Logged In User Dashboard Portal Context --- */
          <>
            <h1 className="profile-title">My Account</h1>
            
            <div className="profile-avatar-circle">
              {getInitials(user.name)}
            </div>

            <div className="profile-details-stack">
              <div>
                <div className="profile-field-label">Full Name</div>
                <div className="profile-field-value">{user.name}</div>
              </div>
              <div style={{ marginTop: '12px', borderTop: '1px solid rgba(235,220,185,0.05)', paddingTop: '12px' }}>
                <div className="profile-field-label">Email Address</div>
                <div className="profile-field-value">{user.email}</div>
              </div>
            </div>

            <button className="profile-logout-btn" onClick={logout}>
              Disconnect / Logout
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Profile;