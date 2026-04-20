import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
  orderBy,
  doc,
  getDoc,
  limit
} from "firebase/firestore";
import { db } from "../firebase";

const ordersRef = collection(db, "orders");

export const createOrder = async ({ userId, items, totalPrice }) => {
  const docRef = await addDoc(ordersRef, {
    userId,
    items,
    totalPrice,
    createdAt: serverTimestamp()
  });

  return docRef.id;
};

// Paginated fetch: pass lastDoc for next page, pageSize for custom size
export const getUserOrders = async (userId, pageSize = 5, lastDoc = null) => {
  let q = query(
    ordersRef,
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
    limit(pageSize)
  );
  if (lastDoc) {
    const { startAfter } = await import("firebase/firestore");
    q = query(q, startAfter(lastDoc));
  }
  const snapshot = await getDocs(q);
  return {
    orders: snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    })),
    lastDoc: snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null
  };
};

export const getOrderById = async (orderId) => {
  const snapshot = await getDoc(doc(db, "orders", orderId));
  return snapshot.exists()
    ? { id: snapshot.id, ...snapshot.data() }
    : null;
};
const handleCheckout = async () => {
  if (!currentUser) {
    alert("Please log in first.");
    return;
  }

  const items = cart.map(item => ({
    productId: item.id,
    title: item.title,
    price: item.price,
    quantity: item.quantity,
    image: item.image
  }));

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const orderId = await createOrder({
    userId: currentUser.uid,
    items,
    totalPrice
  });

  alert(`Order placed successfully: ${orderId}`);
  clearCart();
};