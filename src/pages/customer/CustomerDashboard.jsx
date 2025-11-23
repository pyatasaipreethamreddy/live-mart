export default function CustomerDashboard() {
    <button
  onClick={() => navigate("/customer/products")}
  className="bg-blue-600 px-4 py-2 rounded mt-4"
>
  View Products
</button>

  return (
    <div className="h-screen bg-gray-900 text-white p-5">
      <h1 className="text-3xl font-bold">Customer Dashboard</h1>
      <p className="mt-3">Welcome! Browse products and place orders.</p>
    </div>
  );
}
