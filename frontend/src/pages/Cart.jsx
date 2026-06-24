import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import lemonImage from "../assets/image/lemon.jpg";
import mangoImage from "../assets/image/mango.jpg";
import gooseberryImage from "../assets/image/gooseberry.jpg";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const imageMap = {
    "Lemon": lemonImage,
    "Mango": mangoImage,
    "Ginger": gooseberryImage,
    "Gooseberry": lemonImage
  };

  useEffect(() => {
    const rawItems = JSON.parse(localStorage.getItem("cart")) || [];
    
    // Group duplicates together into quantities so we can increment/decrement them
    const groupedItems = rawItems.reduce((acc, currentItem) => {
      const existingItem = acc.find(item => item.id === currentItem.id);
      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
      } else {
        acc.push({ ...currentItem, quantity: 1 });
      }
      return acc;
    }, []);

    setCartItems(groupedItems);
  }, []);

  // Update master localStorage whenever quantities shift
  const saveToStorage = (updatedGroupedItems) => {
    setCartItems(updatedGroupedItems);
    
    // Flatten back into a regular array to keep compatibility with your product page code
    const flatCart = updatedGroupedItems.reduce((acc, item) => {
      for (let i = 0; i < item.quantity; i++) {
        // Exclude quantity property to keep storage objects uniform
        const { quantity, ...originalItem } = item;
        acc.push(originalItem);
      }
      return acc;
    }, []);

    localStorage.setItem("cart", JSON.stringify(flatCart));
  };

  // Action Increments
  const incrementQuantity = (id) => {
    const updated = cartItems.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    saveToStorage(updated);
  };

  // Action Decrements
  const decrementQuantity = (id) => {
    const updated = cartItems.map(item => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }).filter(item => item.quantity > 0); // Drops item completely if quantity hits 0
    
    saveToStorage(updated);
  };

  // Calculations derived dynamically 
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // POST EXECUTION TO SPRING BOOT BACKEND
  const placeOrder = async () => {
    const isLoggedIn = localStorage.getItem("loggedIn");
    
    // Fallback email from session profile storage if available
    const userEmail = localStorage.getItem("userEmail") || "customer@example.com"; 

    if (!isLoggedIn) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your basket is empty.");
      return;
    }

    // Map your custom UI grouped layout cleanly to match standard OrderItem.java specs
    const formattedItems = cartItems.map((item) => ({
      productId: item.id,
      productName: item.name,
      quantity: item.quantity,
      price: item.price
    }));

    const orderPayload = {
      customerEmail: userEmail,
      totalAmount: cartTotal,
      items: formattedItems
    };

    try {
      const response = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
      });

      if (response.ok) {
        // Clear all states and local cache upon database success validation
        localStorage.removeItem("cart");
        setCartItems([]);
        navigate("/success");
      } else {
        alert("Failed to submit order payload to backend records.");
      }
    } catch (error) {
      console.error("Transmission error tracking order receipt:", error);
      alert("Backend connection refused. Ensure Spring Boot is running.");
    }
  };

  return (
    <div className="netflix-cart-page">
      <div className="cart-content-container">
        
        {cartItems.length === 0 ? (
          <div className="empty-cart-message">
            <h2>Your Basket is Empty</h2>
            <p>Looks like you haven't added any fresh harvest batches yet.</p>
            <button className="place-order-btn" style={{ width: "auto", padding: "12px 30px" }} onClick={() => navigate("/product")}>
              Browse Products
            </button>
          </div>
        ) : (
          <>
            {/* Left Stream Stack */}
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-left-block">
                    <div className="cart-item-thumbnail">
                      <img src={imageMap[item.name] || lemonImage} alt={item.name} />
                    </div>
                    <div className="cart-item-info">
                      <h3>{item.name}</h3>
                      <p>₹{item.price} / kg</p>
                    </div>
                  </div>

                  {/* Pill Controller Segment */}
                  <div className="cart-item-right-block">
                    <div className="zepto-counter-pill">
                      <button className="pill-action-btn" onClick={() => decrementQuantity(item.id)}>−</button>
                      <span className="pill-quantity-display">{item.quantity}</span>
                      <button className="pill-action-btn" onClick={() => incrementQuantity(item.id)}>+</button>
                    </div>
                    <p className="cart-item-row-total">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Summary Sidebar Panel */}
            <div className="cart-summary-card">
              <h2 className="summary-title">Order Summary</h2>
              <div className="summary-detail-row">
                <span>Items total ({totalItemCount})</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="summary-detail-row">
                <span>Delivery Charge</span>
                <span style={{ color: "#bfa36b", fontWeight: "600" }}>FREE</span>
              </div>
              <div className="summary-total-row">
                <span>Total Amount</span>
                <span>₹{cartTotal}</span>
              </div>
              <button className="place-order-btn" onClick={placeOrder}>
                Place Order
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;