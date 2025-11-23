import { useEffect, useState } from "react";
import { db } from "../../firebase/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import RetailerLayout from "../../layouts/RetailerLayout";


export default function WholesaleProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const q = query(
        collection(db, "products"),
        where("role", "==", "wholesaler")
      );

      const snap = await getDocs(q);
      setProducts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };

    load();
  }, []);

  return (
    <RetailerLayout>
      <h1 className="text-3xl font-bold mb-5">Wholesale Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div
            key={p.id}
            className="bg-gray-800 p-4 rounded cursor-pointer hover:bg-gray-700"
            onClick={() => navigate(`/retailer/wholesale/product/${p.id}`)}
          >
            <img src={p.image} className="h-40 w-full object-cover rounded" />
            <h2 className="text-xl mt-2">{p.name}</h2>
            <p className="text-gray-400">₹{p.price}</p>
            <p className="text-sm mt-1">Wholesaler Stock: {p.stock}</p>
          </div>
        ))}
      </div>
    </RetailerLayout>
  );
}
