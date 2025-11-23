import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import RetailerLayout from "../../layouts/RetailerLayout";

// IMPORT ORDER CARD
import OrderCard from "../../components/OrderCard";

export default function RetailerOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadOrders = async () => {
      const snap = await getDocs(collection(db, "orders"));
      setOrders(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    loadOrders();
  }, []);

  return (
    <RetailerLayout>
      <h1 className="text-3xl font-bold mb-5">Customer Orders</h1>

      <div className="flex flex-col gap-4">
        {orders.map((o) => (
          <OrderCard
            key={o.id}
            order={o}
            onClick={() => navigate(`/retailer/orders/${o.id}`)}
          />
        ))}
      </div>
    </RetailerLayout>
  );
}
