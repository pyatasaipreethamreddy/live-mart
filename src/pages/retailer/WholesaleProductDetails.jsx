import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import RetailerLayout from "../../layouts/RetailerLayout";


export default function WholesaleProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const load = async () => {
      const ref = doc(db, "products", id);
      const snap = await getDoc(ref);
      if (snap.exists()) setProduct(snap.data());
    };

    load();
  }, [id]);

  const addToWholesaleCart = async () => {
    const userId = auth.currentUser.uid;
    const ref = doc(db, "wholesale_carts", userId);

    await setDoc(
      ref,
      {
        [id]: {
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
        },
      },
      { merge: true }
    );

    alert("Added to Wholesale Cart!");
    navigate("/retailer/wholesale-cart");
  };

  if (!product) return <div>Loading...</div>;

  return (
    <RetailerLayout>
      <img src={product.image} className="w-full max-w-md mx-auto rounded" />

      <h1 className="text-3xl font-bold mt-5">{product.name}</h1>
      <p className="text-2xl mt-3">₹{product.price}</p>

      <button
        onClick={addToWholesaleCart}
        className="bg-blue-600 px-5 py-2 rounded mt-5"
      >
        Add to Wholesale Cart
      </button>
    </RetailerLayout>
  );
}
