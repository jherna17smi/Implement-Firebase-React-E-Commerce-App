import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
  limit
} from "firebase/firestore";
import { db } from "../firebase";

const productsRef = collection(db, "products");

export const getAllProducts = async () => {
  try {
    const q = query(productsRef, orderBy("title"), limit(20));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    }));
  } catch (err) {
    throw err;
  }
};

export const addProduct = async (product) => {
  try {
    const docRef = await addDoc(productsRef, product);
    console.log("addProduct success", docRef.id, product);
    return { id: docRef.id, ...product };
  } catch (err) {
    console.error("addProduct error", err);
    throw err;
  }
};

export const updateProduct = async (id, updates) => {
  await updateDoc(doc(db, "products", id), updates);
};

export const deleteProduct = async (id) => {
  await deleteDoc(doc(db, "products", id));
};
