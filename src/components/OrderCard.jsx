export default function OrderCard({ order, onClick }) {
  return (
    <div
      className="bg-gray-800 p-4 rounded hover:bg-gray-700 cursor-pointer"
      onClick={onClick}
    >
      <h2 className="text-xl font-bold">Order ID: {order.id}</h2>
      <p>Status: {order.status}</p>
      <p>Total: ₹{order.total}</p>
    </div>
  );
}
