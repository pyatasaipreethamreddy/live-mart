import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, "products"));
      setProducts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    load();
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen p-5">
      <h1 className="text-3xl font-bold mb-5">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div
            key={p.id}
            onClick={() => navigate(`/customer/product/${p.id}`)}
            className="bg-gray-800 p-4 rounded cursor-pointer hover:bg-gray-700"
          >
            <img src={p.image} className="h-40 w-full object-cover rounded" />
            <h2 className="text-xl mt-2">{p.name}</h2>
            <p className="text-gray-400">₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
