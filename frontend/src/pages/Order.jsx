import { useEffect, useState } from "react";
import "./Order.css";

function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Look up the placed orders track list from application execution cache
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    
    // Check if storage holds a single raw order batch list or multiple past purchases.
    // To handle your current code gracefully, wrap a lone item list array into a history cluster matrix:
    if (storedOrders.length > 0 && !storedOrders[0].orderId) {
      const compiledMockOrder = {
        orderId: "MMK-1001",
        dateStamp: "Today, June 23",
        itemsList: storedOrders,
        status: "Confirmed"
      };
      setOrders([compiledMockOrder]);
    } else {
      setOrders(storedOrders);
    }
  }, []);

  // Compute precise aggregate totals factoring in quantities safely
  const calculateOrderTotal = (itemsList) => {
    return itemsList.reduce((total, item) => {
      const unitQuantity = item.quantity || 1;
      return total + (item.price * unitQuantity);
    }, 0);
  };

  return (
    <div className="netflix-orders-page">
      <div className="orders-history-container">
        
        {orders.length === 0 ? (
          /* Empty Order Slate Presentation Frame */
          <div className="empty-orders-view">
            <h2>No Placed Orders Yet</h2>
            <p>Your purchase records list is currently empty. Head over to products to order batches.</p>
          </div>
        ) : (
          /* Map out history cards dynamically */
          orders.map((order, index) => (
            <div key={index} className="premium-order-card">
              
              {/* Header: ID, Date & Badge Status */}
              <div className="order-card-header">
                <div className="order-id-block">
                  <h3>Order #{order.orderId || `100${index + 1}`}</h3>
                  <span className="order-timestamp">{order.dateStamp || "June 23, 2026"}</span>
                </div>
                <div className={`order-status-badge ${String(order.status || 'confirmed').toLowerCase()}`}>
                  {order.status || "Confirmed"}
                </div>
              </div>

              {/* Body: Purchased Harvest Batches List */}
              <div className="order-card-body">
                <span className="orders-headline">Harvest Batches</span>
                <div className="order-items-tags-row">
                  {order.itemsList && order.itemsList.map((item, itemIndex) => (
                    <div key={itemIndex} className="order-item-tag">
                      {item.name} {item.quantity ? `(x${item.quantity})` : ""}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer: Summarized Total Ledger Block */}
              <div className="order-card-footer">
                <span className="order-total-label">Grand Total Payment</span>
                <span className="order-total-price">₹{calculateOrderTotal(order.itemsList || [])}</span>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Order;