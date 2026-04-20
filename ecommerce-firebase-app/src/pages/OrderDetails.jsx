import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrderById } from "../services/orderService";

export default function OrderDetails() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const data = await getOrderById(orderId);
        setOrder(data);
        setError("");
      } catch (err) {
        setError("Failed to load order: " + err.message);
      }
      setLoading(false);
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <div>Loading order...</div>;
  if (error) return <div style={{color: 'red'}}>{error}</div>;
  if (!order) return <div>Order not found.</div>;

  return (
    <div>
      <h2>Order Details</h2>
      <p><b>Order ID:</b> {order.id}</p>
      <p><b>Date:</b> {order.createdAt?.toDate?.().toLocaleString?.() || "Pending..."}</p>
      <p><b>Total Price:</b> ${order.totalPrice}</p>
      <h3>Products</h3>
      <ul>
        {order.items?.map((item, idx) => (
          <li key={item.productId || idx}>
            <b>{item.title}</b> x {item.quantity} @ ${item.price} each = ${item.price * item.quantity}
          </li>
        ))}
      </ul>
      <Link to="/orders">Back to Order History</Link>
    </div>
  );
}