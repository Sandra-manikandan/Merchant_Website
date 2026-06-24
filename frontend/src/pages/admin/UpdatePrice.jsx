import { useState, useEffect } from "react";
// Back out twice: out of admin, out of pages, and into assets
import lemonImage from "../../assets/image/lemon.jpg";
import mangoImage from "../../assets/image/mango.jpg";
import gooseberryImage from "../../assets/image/gooseberry.jpg";
import "./UpdatePrice.css";

function UpdatePrice() {
  // Initialize with an empty array to wait for DB data
  const [products, setProducts] = useState([]);

  // Helper function to map matching catalog images dynamically
  const getProductImage = (name) => {
    if (!name) return lemonImage;
    const lowerName = name.toLowerCase();
    if (lowerName.includes("lemon")) return lemonImage;
    if (lowerName.includes("mango")) return mangoImage;
    if (lowerName.includes("gooseberry") || lowerName.includes("ginger")) return gooseberryImage;
    return lemonImage;
  };

  // 1. Fetch live products from database on mount
  const fetchMarketRates = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/products");
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error("Failed to pull live catalog rates.");
      }
    } catch (error) {
      console.error("Database connection fault on rates fetch:", error);
    }
  };

  useEffect(() => {
    fetchMarketRates();
  }, []);

  // 2. Persist price changes directly to backend product tables
  const handlePriceChange = async (id, newPrice) => {
    const numericPrice = Number(newPrice) || 0;

    // Update UI state instantly
    const updatedProducts = products.map(p => 
      p.id === id ? { ...p, price: numericPrice } : p
    );
    setProducts(updatedProducts);

    // Find the full updated item object to send over to Hibernate
    const targetedProduct = updatedProducts.find(p => p.id === id);

    if (targetedProduct) {
      try {
        const response = await fetch(`http://localhost:8080/api/products/${id}`, {
          method: "PUT", // Matches our Spring Boot put handler definition
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(targetedProduct),
        });

        if (!response.ok) {
          console.error("Database rejected price update transaction.");
        }
      } catch (error) {
        console.error("Network fault syncronizing live price modification:", error);
      }
    }
  };

  return (
    <div className="price-update-container">
      <div className="admin-page-header">
        <h1>Wholesale Price Engine</h1>
        <p>Adjust market rates and global crop valuations instantly.</p>
      </div>

      <div className="price-matrix-grid">
        {products.map((product) => (
          <div key={product.id} className="price-control-card">
            <div className="price-card-media">
              <img src={getProductImage(product.name)} alt={product.name} />
              <div className="crop-overlay-tag">{product.name}</div>
            </div>
            <div className="price-input-wrapper">
              <label className="field-caption">Rate per kg</label>
              <div className="currency-pill-input">
                <span className="currency-symbol">₹</span>
                <input 
                  type="number" 
                  value={product.price || 0} 
                  onChange={(e) => handlePriceChange(product.id, e.target.value)} 
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div style={{ textTransform: "uppercase", letterSpacing: "1px", textAlign: "center", color: "rgba(247, 244, 240, 0.4)", width: "100%", padding: "40px 0" }}>
          No catalog metrics discovered in the live ledger database
        </div>
      )}
    </div>
  );
}

export default UpdatePrice;