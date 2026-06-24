import { useState, useEffect } from "react";
import "./ManageOrders.css";

function ManageOrders() {
  // Initialize as an empty array to await database contents
  const [incomingOrders, setIncomingOrders] = useState([]);

  // 1. Fetch live orders from the database on component render
  const fetchLiveOrders = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/orders");
      if (response.ok) {
        const data = await response.json();
        setIncomingOrders(data);
      } else {
        console.error("Failed to collect live backend orders.");
      }
    } catch (error) {
      console.error("Error connecting to order backend pipeline:", error);
    }
  };

  useEffect(() => {
    fetchLiveOrders();
  }, []);

  // 2. Persist tracking dropdown state changes to MySQL
  const updateOrderStatus = async (id, nextStatus) => {
    // Instantly update UI state locally
    setIncomingOrders(prev => prev.map(order => 
      order.id === id ? { ...order, status: nextStatus } : order
    ));

    try {
      // Send the updated tracking status back to your Spring Boot Controller
      const response = await fetch(`http://localhost:8080/api/orders/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!response.ok) {
        console.error("Backend refused tracking status transaction update.");
      }
    } catch (error) {
      console.error("Network exception synchronizing status changes:", error);
    }
  };

  // Helper method to format nested OrderItems into a readable list string
  const formatItemsPayload = (items) => {
    if (!items || items.length === 0) return "No items";
    return items.map(item => `${item.productName || 'Product'} (x${item.quantity})`).join(", ");
  };

  return (
    <div className="admin-page-frame">
      <div className="admin-page-header">
        <h1>Manage Orders Pipeline</h1>
        <p>Authorize fulfillment loops, alter tracking variables, and review client transactions.</p>
      </div>

      <div className="admin-table-container">
        <table className="premium-admin-table">
          <thead>
            <tr>
              <th>Order Ref Reference</th>
              <th>Consignee / Client</th>
              <th>Items Payload</th>
              <th>Grand Total Payment</th>
              <th>Pipeline Tracking Status</th>
            </tr>
          </thead>
          <tbody>
            {incomingOrders.map((order) => (
              <tr key={order.id}>
                <td className="font-bold text-gold">#{order.id}</td>
                {/* Fallback display fields mapping to Order.java structure */}
                <td>{order.customerEmail || "Anonymous Guest"}</td>
                <td className="text-muted">{formatItemsPayload(order.items)}</td>
                <td className="font-semibold">₹{order.totalAmount}</td>
                <td>
                  <select 
                    className={`table-status-dropdown ${(order.status || "PENDING").toLowerCase()}`}
                    value={order.status || "PENDING"}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {incomingOrders.length === 0 && (
          <div style={{ padding: "40px 0", textAlign: "center", color: "rgba(247, 244, 240, 0.4)" }}>
            No Customer Transactions Present in Database
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageOrders;