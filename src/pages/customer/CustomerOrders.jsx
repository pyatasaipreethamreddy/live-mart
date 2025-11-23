import { useEffect, useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import OrderCard from "../../components/OrderCard"; // ⭐ Import OrderCard

export default function CustomerOrders() {
  const [orders, setOrders] = useState([]);
  const userId = auth.currentUser.uid;

  useEffect(() => {
    const loadOrders = async () => {
      const q = query(
        collection(db, "orders"),
        where("customerId", "==", userId)
      );

      const snap = await getDocs(q);
      setOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    loadOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-5">My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((o) => (
            <OrderCard key={o.id} order={o} />
          ))}
        </div>
      )}
    </div>
  );
}
