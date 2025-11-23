import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 h-screen p-5 fixed">
      <h1 className="text-2xl font-bold text-white mb-8">LiveMart</h1>

      <nav className="flex flex-col gap-4 text-white">
        <Link className="hover:text-blue-400" to="/retailer">
          Dashboard
        </Link>

        <Link className="hover:text-blue-400" to="/retailer/add-product">
          Add Product
        </Link>

        <Link className="hover:text-blue-400" to="/retailer/wholesale-products">
          Order from Wholesaler
        </Link>

        <Link className="hover:text-blue-400" to="/retailer/orders">
          Customer Orders
        </Link>

        <Link className="hover:text-blue-400" to="/login">
          Logout
        </Link>
      </nav>
    </div>
  );
}
