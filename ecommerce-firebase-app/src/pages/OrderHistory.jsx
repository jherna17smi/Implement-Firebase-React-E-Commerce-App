
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserOrders } from "../services/orderService";
import { Link } from "react-router-dom";

export default function OrderHistory() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }
    setOrders([]);
    setLastDoc(null);
    setHasMore(true);
    setError("");
    loadMoreOrders(true);
    // eslint-disable-next-line
  }, [currentUser]);

  const loadMoreOrders = async (isFirst = false) => {
    if (!currentUser) return;
    setLoading(true);
    setError("");
    try {
      const { orders: newOrders, lastDoc: newLastDoc } = await getUserOrders(
        currentUser.uid,
        5,
        isFirst ? null : lastDoc
      );
      setOrders((prev) => isFirst ? newOrders : [...prev, ...newOrders]);
      setLastDoc(newLastDoc);
      setHasMore(newOrders.length === 5);
    } catch (err) {
      setError("Failed to load orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Order History</h2>
      {loading && <p>Loading orders...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && orders.length === 0 && <p>No orders found.</p>}
      {!loading && !error && orders.map(order => (
        <div key={order.id}>
          <p>Order ID: {order.id}</p>
          <p>Total: ${order.totalPrice}</p>
          <p>Date: {order.createdAt?.toDate?.().toLocaleString?.() || "Pending..."}</p>
          <Link to={`/orders/${order.id}`}>View Details</Link>
        </div>
      ))}
      {!loading && hasMore && orders.length > 0 && (
        <button onClick={() => loadMoreOrders(false)} style={{marginTop: 16}}>Load More</button>
      )}
    </div>
  );
}