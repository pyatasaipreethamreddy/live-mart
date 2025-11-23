import { useEffect, useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { doc, getDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import RetailerLayout from "../../layouts/RetailerLayout";


export default function PlaceWholesaleOrder() {
  const [cart, setCart] = useState({});
  const userId = auth.currentUser.uid;
  const navigate = useNavigate();

  useEffect(() => {
    const loadCart = async () => {
      const ref = doc(db, "wholesale_carts", userId);
      const snap = await getDoc(ref);
      if (snap.exists()) setCart(snap.data());
    };
    loadCart();
  }, []);

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    await addDoc(collection(db, "wholesale_orders"), {
      retailerId: userId,
      products: cart,
      total,
      status: "placed",
      createdAt: serverTimestamp()
    });

    alert("Wholesale Order Sent!");
    navigate("/retailer");
  };

  return (
    <RetailerLayout>
      <h1 className="text-3xl font-bold">Confirm Wholesale Order</h1>

      <h2 className="text-2xl mt-5">Total: ₹{total}</h2>

      <button
        onClick={placeOrder}
        className="bg-green-600 px-5 py-2 rounded mt-5"
      >
        Place Order
      </button>
    </RetailerLayout>
  );
}
