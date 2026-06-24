import { useState, useEffect } from "react";
import lemonImage from "../assets/image/lemon.jpg";
import mangoImage from "../assets/image/mango.jpg";
import gooseberryImage from "../assets/image/gooseberry.jpg";
import Toast from "../components/Toast"; // Make sure path points to your Toast file
import "./Product.css";

function Product() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("all");
  
  // Custom Toast State Engine
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const getProductImage = (product) => {
    if (product.imageUrl) return product.imageUrl;
    
    const name = product.name.toLowerCase();
    if (name.includes("lemon")) return lemonImage;
    if (name.includes("mango")) return mangoImage;
    if (name.includes("gooseberry")) return gooseberryImage;
    if (name.includes("ginger")) return gooseberryImage;
    
    return lemonImage;
  };

  useEffect(() => {
    const fetchMarketplaceStock = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/products");
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          console.error("Failed to collect backend product catalog.");
        }
      } catch (error) {
        console.error("Error connecting to marketplace backend:", error);
      }
    };

    fetchMarketplaceStock();
  }, []);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Upgraded from generic browser alert to modern success toast notification
    setToast({
      show: true,
      message: `${product.name} successfully added to basket!`,
      type: "success"
    });
  };

  let filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sortOption === "lowToHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOption === "highToLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="netflix-products-page">
      
      <div className="products-filter-bar">
        <input
          type="text"
          className="product-search-input"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="product-sort-select"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="all">Sort by: Default</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      <div className="products-display-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-premium-card">
            
            <div className="product-card-image-box">
              <img src={getProductImage(product)} alt={product.name} />
            </div>

            <div className="product-card-details">
              <h3 className="product-card-title">{product.name}</h3>
              <p className="product-card-price">₹{product.price} / kg</p>
            </div>

            <button 
              className="product-add-cart-btn"
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>
            
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div style={{ textTransform: "uppercase", letterSpacing: "1px", textAlign: "center", color: "rgba(247, 244, 240, 0.4)", width: "100%", padding: "80px 0" }}>
          No Matching Ledger Items Discovered
        </div>
      )}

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

export default Product;