import { useState, useEffect } from "react";
import lemonImage from "../../assets/image/lemon.jpg";
import mangoImage from "../../assets/image/mango.jpg";
import gooseberryImage from "../../assets/image/gooseberry.jpg";
import "./ManageProducts.css";

function ManageProduct() {
  // 1. Initialize empty array state to sync with database
  const [products, setProducts] = useState([]);

  const getProductImage = (name) => {
    if (!name) return lemonImage;
    const lowerName = name.toLowerCase();
    if (lowerName.includes("lemon")) return lemonImage;
    if (lowerName.includes("mango")) return mangoImage;
    if (lowerName.includes("gooseberry") || lowerName.includes("ginger")) return gooseberryImage;
    return lemonImage;
  };

  // 2. Fetch live data from backend MySQL database on component mount
  const fetchInventory = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/products");
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error("Failed to collect backend inventory ledger.");
      }
    } catch (error) {
      console.error("Error connecting to inventory backend:", error);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // 3. Integrated PUT/PATCH request handler to save updates directly to MySQL
  const updateProductInDatabase = async (updatedProduct) => {
    try {
      const response = await fetch(`http://localhost:8080/api/products/${updatedProduct.id}`, {
        method: "PUT", // Ensure your backend controller has a matching @PutMapping("/{id}")
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
      });
      if (!response.ok) {
        console.error("Database sync failed for product updates.");
      }
    } catch (error) {
      console.error("Network error updating live product state:", error);
    }
  };

  // Handle live inline Price Modification
  const handlePriceModification = (id, updatedVal) => {
    const numericVal = Number(updatedVal) || 0;
    
    // Update frontend state instantly
    const updatedList = products.map(p => 
      p.id === id ? { ...p, price: numericVal } : p
    );
    setProducts(updatedList);

    // Persist changes down to backend
    const targetedProduct = updatedList.find(p => p.id === id);
    if (targetedProduct) updateProductInDatabase(targetedProduct);
  };

  // Handle live inline Stock Modification
  const handleStockModification = (id, updatedVal) => {
    const numericVal = Number(updatedVal) || 0;

    // Update frontend state instantly
    const updatedList = products.map(p => 
      p.id === id ? { ...p, stock: numericVal } : p
    );
    setProducts(updatedList);

    // Persist changes down to backend
    const targetedProduct = updatedList.find(p => p.id === id);
    if (targetedProduct) updateProductInDatabase(targetedProduct);
  };

  return (
    <div className="admin-page-frame">
      <div className="admin-page-header">
        <h1>Global Catalog Ledger</h1>
        <p>Seamlessly rewrite values, re-route inventory levels, and check stock statuses directly inline.</p>
      </div>

      <div className="admin-table-container">
        <table className="premium-admin-table">
          <thead>
            <tr>
              <th>Batch Crop Product</th>
              <th>Category</th>
              <th>Base Value (UpdatePrice.jsx)</th>
              <th>Available Vol (UpdateStock.jsx)</th>
              <th>Status Alert</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="table-product-flex">
                    <img src={getProductImage(product.name)} alt="" className="table-row-avatar" />
                    <span>{product.name}</span>
                  </div>
                </td>
                <td><span className="admin-pill-tag">{product.category || "General"}</span></td>
                
                {/* Live Input Field for Price Customization */}
                <td>
                  <div className="admin-input-pill-box">
                    <span>₹</span>
                    <input 
                      type="number" 
                      value={product.price || 0}
                      onChange={(e) => handlePriceModification(product.id, e.target.value)}
                    />
                  </div>
                </td>

                {/* Live Input Field for Stock Level Updates */}
                <td>
                  <div className="admin-input-pill-box">
                    <input 
                      type="number" 
                      value={product.stock || 0}
                      onChange={(e) => handleStockModification(product.id, e.target.value)}
                    />
                    <span>kg</span>
                  </div>
                </td>

                {/* Alert Logic Flag Hook */}
                <td>
                  {product.stock <= 10 ? (
                    <span className="alert-flag danger">Critical Low</span>
                  ) : (
                    <span className="alert-flag compliant">Healthy</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageProduct;