import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  // State for products and dynamic analytics counters
  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalRevenue: 48900, 
    activeOrders: 14,    
    totalProducts: 0,
    lowStockAlerts: 0
  });

  // State for managing custom toast notification status
  const [toast, setToast] = useState({ visible: false, message: "", type: "success" });

  // State for the product adding form
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Citrus", // Defaulted to citrus to align with crop ledger profiles
    price: "",
    stock: "",
    imageUrl: "",
    description: ""
  });

  // Helper trigger function to invoke the premium toast animation message
  const showNotification = (message, type = "success") => {
    setToast({ visible: true, message, type });
    // Automatically fade out notification banner after 3.5 seconds
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3500);
  };

  // Fetch products dynamically from your Spring Boot API
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/products");
      if (response.ok) {
        const data = await response.json();
        setProducts(data);

        // Compute live metrics based on database contents
        const totalItems = data.length;
        const lowStockCount = data.filter(item => item.stock <= 5).length;

        setAnalytics(prev => ({
          ...prev,
          totalProducts: totalItems,
          lowStockAlerts: lowStockCount
        }));
      } else {
        console.error("Failed to fetch product inventory.");
      }
    } catch (error) {
      console.error("Error connecting to products API:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle sending a new product payload to the backend
  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newProduct.name,
          category: newProduct.category,
          price: parseFloat(newProduct.price),
          stock: parseInt(newProduct.stock),
          imageUrl: newProduct.imageUrl,
          description: newProduct.description
        }),
      });

      if (response.ok) {
        showNotification("Product provisioned and logged to ledger successfully!", "success");
        setNewProduct({ name: "", category: "Citrus", price: "", stock: "", imageUrl: "", description: "" });
        fetchProducts();
      } else {
        showNotification("Database transaction failed. Verify field inputs.", "error");
      }
    } catch (error) {
      console.error("Error creating product:", error);
      showNotification("Backend communication link down.", "error");
    }
  };

  return (
    <div className="admin-page-frame">
      
      {/* ─── CUSTOM PREMIUM TOAST NOTIFICATION HUD ─── */}
      {toast.visible && (
        <div className={`custom-toast-notification ${toast.type}`}>
          <div className="toast-accent-line" />
          <span className="toast-icon">{toast.type === "success" ? "✓" : "✕"}</span>
          <span className="toast-msg-body">{toast.message}</span>
        </div>
      )}

      <div className="admin-page-header">
        <h1>Command Center Analytics</h1>
        <p>Live global overview of wholesale values, logistics, and harvest movement.</p>
      </div>

      {/* Analytics Matrix Grid */}
      <div className="admin-metrics-grid">
        <div className="admin-stat-card">
          <span className="stat-label">Total Revenue Ledger</span>
          <span className="stat-value">₹{analytics.totalRevenue.toLocaleString()}</span>
          <span className="stat-trend positive">↑ +12% this week</span>
        </div>
        <div className="admin-stat-card">
          <span className="stat-label">Active Dispatches</span>
          <span className="stat-value">{analytics.activeOrders} Orders</span>
          <span className="stat-trend neon-blue">In Pipeline</span>
        </div>
        <div className="admin-stat-card">
          <span className="stat-label">Monitored SKUs</span>
          <span className="stat-value">{analytics.totalProducts} Items</span>
          <span className="stat-trend gold">Synced Live</span>
        </div>
        <div className="admin-stat-card warning-glow">
          <span className="stat-label">Stock Exceptions</span>
          <span className="stat-value text-red">{analytics.lowStockAlerts} Alerts</span>
          <span className="stat-trend text-red">Needs Replenishment</span>
        </div>
      </div>

      {/* Main Management Layout Split Layer */}
      <div className="admin-dashboard-split">
        
        {/* Left Side: Interactive Add Product Panel */}
        <div className="dashboard-subpanel setup-panel">
          <h3>Provision New Stock Item</h3>
          <form onSubmit={handleAddProduct} className="ledger-form">
            <input 
              type="text" 
              placeholder="Product Name " 
              value={newProduct.name}
              onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
              required
              className="ledger-input"
            />
            <div className="form-row-split">
              <input 
                type="number" 
                placeholder="Price (₹)" 
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                required
                className="ledger-input"
              />
              <input 
                type="number" 
                placeholder="Initial Stock" 
                value={newProduct.stock}
                onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                required
                className="ledger-input"
              />
            </div>
            <input 
              type="text" 
              placeholder="Image URL (Optional)" 
              value={newProduct.imageUrl}
              onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})}
              className="ledger-input"
            />
            <textarea 
              placeholder="Item Details / Description" 
              value={newProduct.description}
              onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
              className="ledger-textarea"
            />
            <button type="submit" className="ledger-submit-btn">
              Deploy Item to Ledger
            </button>
          </form>
        </div>

        {/* Corrected Comment Block to fix the layout structure split */}
        <div className="dashboard-subpanel feed-panel">
          <h3>Live Inventory Feed</h3>
          <div className="inventory-scroll-container">
            {products.map((product) => (
              <div 
                key={product.id} 
                className={`feed-item-card ${product.stock <= 5 ? "low-stock-border" : "normal-stock-border"}`}
              >
                <div className="feed-item-info">
                  <h4>{product.name}</h4>
                  <span className="feed-item-category">{product.category || "General"}</span>
                </div>
                <div className="feed-item-metrics">
                  <div className="feed-item-price">₹{product.price}</div>
                  <div className={`feed-item-stock ${product.stock <= 5 ? "text-red" : "text-muted"}`}>
                    {product.stock} units left
                  </div>
                </div>
              </div>
            ))}
            
            {products.length === 0 && (
              <p className="empty-feed-notice">
                No active records discovered in your database. Provision stock using the panel.
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;