import { useNavigate } from "react-router-dom";
import RetailerLayout from "../../layouts/RetailerLayout";

export default function RetailerDashboard() {
  const navigate = useNavigate();

  return (
    <RetailerLayout>
      <h1 className="text-3xl font-bold">Retailer Dashboard</h1>
      <p className="mt-3">Manage inventory, view orders, and stock updates.</p>

      <div className="mt-6 flex flex-col gap-4">
        <button
          onClick={() => navigate("/retailer/add-product")}
          className="bg-blue-600 px-4 py-2 rounded"
        >
          Add Product
        </button>

        <button
          onClick={() => navigate("/retailer/orders")}
          className="bg-purple-600 px-4 py-2 rounded"
        >
          View Customer Orders
        </button>

        <button
          onClick={() => navigate("/retailer/wholesale-products")}
          className="bg-orange-600 px-4 py-2 rounded"
        >
          Order from Wholesaler
        </button>
      </div>
    </RetailerLayout>
  );
}
