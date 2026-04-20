import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/orderService";
import { useNavigate } from "react-router-dom";

// Simple demo cart for testing order creation
const DEMO_CART = [
  { id: "1", title: "Laptop", price: 999, quantity: 1 },
  { id: "2", title: "Headphones", price: 199, quantity: 2 }
];

export default function Cart() {
  const { currentUser } = useAuth();
  const [cart, setCart] = useState(DEMO_CART);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (!currentUser) {
      setError("Please log in first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await createOrder({
        userId: currentUser.uid,
        items: cart,
        totalPrice
      });
      setCart([]);
      navigate("/orders");
    } catch (err) {
      setError("Failed to create order: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <ul>
          {cart.map(item => (
            <li key={item.id}>
              {item.title} x {item.quantity} = ${item.price * item.quantity}
            </li>
          ))}
        </ul>
      )}
      <div>Total: ${totalPrice}</div>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <button onClick={handleCheckout} disabled={loading || cart.length === 0}>
        {loading ? "Placing Order..." : "Checkout"}
      </button>
    </div>
  );
}
