import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import OrderCard from "../../components/OrderCard"; // ⭐ Import order card

export default function WholesaleOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, "wholesale_orders"));
      setOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    load();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "wholesale_orders", id), { status });
    alert("Updated!");
  };

  return (
    <div className="min-h-screen bg-gray-900 p-5 text-white">
      <h1 className="text-3xl font-bold mb-5">Wholesale Orders</h1>

      <div className="flex flex-col gap-4">
        {orders.map((o) => (
          <div
            key={o.id}
            className="bg-gray-800 p-4 rounded flex flex-col gap-3"
          >
            {/* ⭐ Reusable OrderCard at the top */}
            <OrderCard order={o} />

            {/* ⭐ Product list */}
            <div className="mt-2">
              <h3 className="text-lg font-semibold">Items:</h3>
              {Object.values(o.products).map((item, idx) => (
                <p key={idx} className="text-sm mt-1">
                  {item.name} x {item.quantity}
                </p>
              ))}
            </div>

            {/* ⭐ Status update buttons */}
            <div className="flex gap-3 mt-3">
              <button
                onClick={() => updateStatus(o.id, "accepted")}
                className="bg-blue-600 px-3 py-1 rounded"
              >
                Accept
              </button>

              <button
                onClick={() => updateStatus(o.id, "shipped")}
                className="bg-yellow-600 px-3 py-1 rounded"
              >
                Ship
              </button>

              <button
                onClick={() => updateStatus(o.id, "delivered")}
                className="bg-green-600 px-3 py-1 rounded"
              >
                Deliver
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
