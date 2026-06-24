import { useNavigate } from "react-router-dom";
import heroImage from "../assets/image/shop.webp";
import lemonImage from "../assets/image/lemon.jpg";
import mangoImage from "../assets/image/mango.jpg";
import gooseberryImage from "../assets/image/gooseberry.jpg";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="netflix-hero-homepage" 
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="cinematic-overlay"></div>

      <div className="netflix-home-container">
        
        {/* MIDSECTION: Width optimized safe block row */}
        <div className="hero-billboard-content">
          
          {/* Left Side: Writings Panel */}
          <div className="billboard-text-panel">
            <span className="hero-est-tag">Estd. 2000 • Melamuri, Palakkad</span>
            <h1 className="hero-brand-title">MMK</h1>
            <h2 className="hero-brand-subtitle">Lemon Merchant</h2>
            
            {/* Golden Accent Detail Subbar */}
            <div className="hero-accent-row">
              <span className="accent-line"></span>
          
              <span className="accent-line"></span>
            </div>

            <p className="hero-narrative">
              Hand-picked fresh lemons, rich mangoes, sharp ginger, and crisp gooseberries 
              brought directly from the bustling local market straight to your kitchen.
            </p>
          </div>

          {/* Right Side: Proximity Actions Button Dock */}
          <div className="billboard-action-panel">
            <button 
              className="netflix-action-btn" 
              onClick={() => navigate("/product")}
            >
              <span className="play-icon">✦</span> Explore Products
            </button>
          </div>

        </div>

        {/* BOTTOM SLIDER TRACK (With Live Netflix Hover Micro-Interactions) */}
        <div className="netflix-slider-section">
          <h3 className="slider-row-title">Trending Seasonal Batches</h3>
          <div className="netflix-card-row">
            
            <div className="netflix-card" data-label="Fresh Lemons">
              <div className="card-image-wrapper">
                <img src={lemonImage} alt="Lemons" />
              </div>
            </div>
            
            <div className="netflix-card" data-label="Rich Mangoes">
              <div className="card-image-wrapper">
                <img src={mangoImage} alt="Mangoes" />
              </div>
            </div>

            <div className="netflix-card" data-label="Crisp Ginger">
              <div className="card-image-wrapper">
                <img src={gooseberryImage} alt="Ginger" />
              </div>
            </div>

            <div className="netflix-card" data-label="Gooseberries">
              <div className="card-image-wrapper">
                <img src={lemonImage} alt="Gooseberries" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;