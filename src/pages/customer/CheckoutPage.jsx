import { useEffect, useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { doc, getDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const [cart, setCart] = useState({});
  const userId = auth.currentUser.uid;
  const navigate = useNavigate();

  useEffect(() => {
    const loadCart = async () => {
      const ref = doc(db, "carts", userId);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setCart(snap.data());
      }
    };
    loadCart();
  }, []);

  const totalPrice = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    await addDoc(collection(db, "orders"), {
      customerId: userId,
      products: cart,
      total: totalPrice,
      status: "placed",
      createdAt: serverTimestamp()
    });

    // Optional: Clear cart
    await doc(db, "carts", userId).delete();

    alert("Order Placed!");
    navigate("/customer/orders");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-5">Checkout</h1>

      {Object.keys(cart).length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="bg-gray-800 p-4 rounded">
            {Object.entries(cart).map(([id, item]) => (
              <div key={id} className="flex justify-between border-b border-gray-700 py-2">
                <span>{item.name}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <h2 className="text-2xl mt-5">Total: ₹{totalPrice}</h2>

          <button
            onClick={placeOrder}
            className="bg-green-600 px-6 py-2 rounded mt-4"
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}
