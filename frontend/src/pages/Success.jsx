import { useNavigate } from "react-router-dom";
import "./Success.css"; // Importing the new separate CSS file

function Success() {
  const navigate = useNavigate();

  return (
    <div className="success-page-wrapper">
      <div className="success-frosted-card">
        
        {/* Animated Checkmark Circle */}
        <div className="success-checkmark-circle">
          ✓
        </div>

        <h1 className="success-brand-title">
          Order Complete
        </h1>

        <p className="success-message-text">
          Thank you for ordering from MMK Lemon Merchant. Your batch specifications have been logged into our ledger.
        </p>

        {/* Action Button */}
        <button 
          onClick={() => navigate("/order")}
          className="success-track-btn"
        >
          Track My Orders
        </button>

      </div>
    </div>
  );
}

export default Success;