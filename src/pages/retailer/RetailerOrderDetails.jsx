import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import RetailerLayout from "../../layouts/RetailerLayout";


export default function RetailerOrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const loadOrder = async () => {
      const ref = doc(db, "orders", id);
      const snap = await getDoc(ref);
      if (snap.exists()) setOrder(snap.data());
    };
    loadOrder();
  }, [id]);

  const updateStatus = async (newStatus) => {
    await updateDoc(doc(db, "orders", id), { status: newStatus });
    alert("Order status updated!");
    setOrder((prev) => ({ ...prev, status: newStatus }));
  };

  if (!order)
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );

  return (
    <RetailerLayout>
      <h1 className="text-3xl font-bold mb-5">Order Details</h1>

      <p><strong>Status:</strong> {order.status}</p>
      <p><strong>Total:</strong> ₹{order.total}</p>

      <h2 className="text-xl font-bold mt-5">Products</h2>
      <div className="mt-2">
        {Object.entries(order.products).map(([pid, item]) => (
          <div key={pid} className="bg-gray-800 p-3 rounded mt-2">
            <p><strong>{item.name}</strong></p>
            <p>Price: ₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-6">Update Status</h2>

      <div className="flex gap-3 mt-3">
        <button
          className="bg-blue-600 px-4 py-2 rounded"
          onClick={() => updateStatus("confirmed")}
        >
          Confirm
        </button>

        <button
          className="bg-yellow-600 px-4 py-2 rounded"
          onClick={() => updateStatus("out for delivery")}
        >
          Out for Delivery
        </button>

        <button
          className="bg-green-600 px-4 py-2 rounded"
          onClick={() => updateStatus("delivered")}
        >
          Delivered
        </button>
      </div>
    </RetailerLayout>
  );
}
