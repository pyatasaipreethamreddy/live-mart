import { useState } from "react";
import { db, auth } from "../../firebase/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    category: "",
    image: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const saveProduct = async () => {
    try {
      await addDoc(collection(db, "products"), {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        addedBy: auth.currentUser.uid,
        role: "wholesaler",
        createdAt: serverTimestamp()
      });

      alert("Product Added!");
      navigate("/retailer");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="h-screen bg-gray-900 text-white p-5">
      <h1 className="text-3xl font-bold mb-5">Add Product</h1>

      <div className="flex flex-col gap-3 w-80">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          onChange={handleChange}
          className="p-2 rounded text-black"
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="p-2 rounded text-black"
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          onChange={handleChange}
          className="p-2 rounded text-black"
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
          className="p-2 rounded text-black"
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
          className="p-2 rounded text-black"
        />

        <button
          onClick={saveProduct}
          className="bg-blue-600 py-2 mt-2 rounded"
        >
          Add Product
        </button>
      </div>
    </div>
  );
}
