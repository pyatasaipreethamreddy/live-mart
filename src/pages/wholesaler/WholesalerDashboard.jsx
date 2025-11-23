import { useNavigate } from "react-router-dom";
export default function WholesalerDashboard() {
  const navigate = useNavigate();
    <button
  onClick={() => navigate("/wholesaler/add-product")}
  className="bg-blue-600 px-4 py-2 rounded mt-4"
>
  Add Product
</button>

  return (
    <div className="h-screen bg-gray-900 text-white p-5">
      <h1 className="text-3xl font-bold">Wholesaler Dashboard</h1>
      <p className="mt-3">Manage bulk inventory and supply products to retailers.</p>
      <button
  onClick={() => navigate("/wholesaler/add-product")}
  className="bg-blue-600 px-4 py-2 rounded mt-4"
>
  Add Product
</button>
    </div>
  );
}
