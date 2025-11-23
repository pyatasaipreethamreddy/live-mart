import { useEffect, useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { doc, getDoc, deleteField, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import RetailerLayout from "../../layouts/RetailerLayout";


export default function WholesaleCart() {
  const [cart, setCart] = useState({});
  const userId = auth.currentUser.uid;
  const navigate = useNavigate();

  const loadCart = async () => {
    const ref = doc(db, "wholesale_carts", userId);
    const snap = await getDoc(ref);
    if (snap.exists()) setCart(snap.data());
  };

  useEffect(() => {
    loadCart();
  }, []);

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const removeItem = async (id) => {
    await updateDoc(doc(db, "wholesale_carts", userId), {
      [id]: deleteField()
    });
    loadCart();
  };

  return (
    <RetailerLayout>
      <h1 className="text-3xl font-bold mb-5">Wholesale Cart</h1>

      {Object.keys(cart).length === 0 ? (
        <p>No items in wholesale cart.</p>
      ) : (
        <>
          {Object.entries(cart).map(([id, item]) => (
            <div key={id} className="bg-gray-800 p-4 rounded mb-3">
              <h2 className="text-xl">{item.name}</h2>
              <p>₹{item.price}</p>
              <button
                onClick={() => removeItem(id)}
                className="bg-red-600 px-4 py-2 rounded mt-2"
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="text-2xl mt-5">Total: ₹{total}</h2>

          <button
            onClick={() => navigate("/retailer/place-wholesale-order")}
            className="bg-green-600 px-4 py-2 rounded mt-4"
          >
            Place Wholesale Order
          </button>
        </>
      )}
    </RetailerLayout>
  );
}
