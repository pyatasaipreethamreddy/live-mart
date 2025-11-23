import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db, auth } from "../../firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      const ref = doc(db, "products", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setProduct(snap.data());
      }
    };

    loadProduct();
  }, [id]);

  const addToCart = async () => {
    const userId = auth.currentUser.uid;

    const cartRef = doc(db, "carts", userId);

    await setDoc(
      cartRef,
      {
        [id]: {
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      },
      { merge: true }
    );

    alert("Added to Cart!");
    navigate("/customer/cart");
  };

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center text-white bg-gray-900">
        Loading product...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-5">
      <img
        src={product.image}
        className="w-full max-w-md mx-auto rounded-lg"
        alt=""
      />

      <h1 className="text-3xl mt-5 font-bold">{product.name}</h1>
      <p className="text-gray-400 mt-2">Category: {product.category}</p>
      <p className="text-2xl mt-3 text-green-400">₹{product.price}</p>
      <p className="mt-3">Stock: {product.stock}</p>

      <button
        onClick={addToCart}
        className="bg-blue-600 px-5 py-2 rounded mt-5"
      >
        Add to Cart
      </button>
    </div>
  );
}
