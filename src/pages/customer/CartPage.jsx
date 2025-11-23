import { useEffect, useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { doc, getDoc, deleteField, updateDoc } from "firebase/firestore";

export default function CartPage() {
  const [cart, setCart] = useState({});
  const userId = auth.currentUser?.uid;

  const loadCart = async () => {
    const ref = doc(db, "carts", userId);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      setCart(snap.data());
    }
  };

  const removeItem = async (productId) => {
    const ref = doc(db, "carts", userId);

    await updateDoc(ref, {
      [productId]: deleteField()
    });

    loadCart();
  };

  useEffect(() => {
    loadCart();
  }, []);

  const totalPrice = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-5">
      <h1 className="text-3xl font-bold mb-5">Your Cart</h1>

      {Object.keys(cart).length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {Object.entries(cart).map(([id, item]) => (
            <div
              key={id}
              className="bg-gray-800 p-4 rounded flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl">{item.name}</h2>
                <p className="text-gray-400">₹{item.price}</p>
              </div>

              <button
                onClick={() => removeItem(id)}
                className="bg-red-600 px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-2xl mt-5">Total: ₹{totalPrice}</h2>

      <button
  onClick={() => navigate("/customer/checkout")}
  className="bg-green-600 px-5 py-2 mt-4 rounded"
>
  Proceed to Checkout
</button>

    </div>
  );
}
