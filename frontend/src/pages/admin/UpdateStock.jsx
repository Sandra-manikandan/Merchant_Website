import { useState, useEffect } from "react";
import "./UpdateStock.css";

function UpdateStock() {
  // Initialize with an empty array to wait for DB data
  const [stockLedger, setStockLedger] = useState([]);

  // 1. Fetch live inventory metrics from database on mount
  const fetchInventoryStock = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/products");
      if (response.ok) {
        const data = await response.json();
        setStockLedger(data);
      } else {
        console.error("Failed to pull live catalog stock metrics.");
      }
    } catch (error) {
      console.error("Database connection fault on stock fetch:", error);
    }
  };

  useEffect(() => {
    fetchInventoryStock();
  }, []);

  // 2. Persist stock adjustments directly to backend product tables
  const modifyStockValue = async (id, delta) => {
    // Calculate new stock and update UI state instantly
    const updatedLedger = stockLedger.map(item => {
      if (item.id === id) {
        const nextStock = Math.max(0, (item.stock || 0) + delta);
        return { ...item, stock: nextStock };
      }
      return item;
    });
    setStockLedger(updatedLedger);

    // Find the full updated item object to transmit to Spring Boot
    const targetedProduct = updatedLedger.find(p => p.id === id);

    if (targetedProduct) {
      try {
        const response = await fetch(`http://localhost:8080/api/products/${id}`, {
          method: "PUT", // Reuses our Spring Boot product put controller route
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(targetedProduct),
        });

        if (!response.ok) {
          console.error("Database rejected stock update transaction.");
        }
      } catch (error) {
        console.error("Network fault synchronizing stock modification:", error);
      }
    }
  };

  return (
    <div className="stock-update-container">
      <div className="admin-page-header">
        <h1>Real-time Stock Allocation</h1>
        <p>Replenish, verify, or scale back current warehouse yields instantly.</p>
      </div>

      <div className="stock-panel-list">
        {stockLedger.map((item) => (
          <div key={item.id} className="stock-adjustment-row">
            <div className="stock-meta-block">
              <h3>{item.name}</h3>
              <span className={`stock-status-pill ${(item.stock || 0) <= 10 ? 'low' : 'optimal'}`}>
                {(item.stock || 0) <= 10 ? 'Critically Deficient' : 'Yield Steady'}
              </span>
            </div>

            <div className="stock-interactive-block">
              <button className="stock-paddle-btn" onClick={() => modifyStockValue(item.id, -10)}>-10</button>
              <button className="stock-paddle-btn" onClick={() => modifyStockValue(item.id, -1)}>-1</button>
              
              <div className="stock-metric-display">
                <span className="numeric-volume">{item.stock || 0}</span>
                <span className="unit-label">kg</span> {/* Fixed text metric display unit fallback */}
              </div>

              <button className="stock-paddle-btn" onClick={() => modifyStockValue(item.id, 1)}>+1</button>
              <button className="stock-paddle-btn" onClick={() => modifyStockValue(item.id, 10)}>+10</button>
            </div>
          </div>
        ))}
      </div>

      {stockLedger.length === 0 && (
        <div style={{ textTransform: "uppercase", letterSpacing: "1px", textAlign: "center", color: "rgba(247, 244, 240, 0.4)", width: "100%", padding: "40px 0" }}>
          No catalog metrics discovered in the live ledger database
        </div>
      )}
    </div>
  );
}

export default UpdateStock;