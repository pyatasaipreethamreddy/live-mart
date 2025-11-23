import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  const selectRole = (role) => {
    localStorage.setItem("selectedRole", role);
    navigate("/signup");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-6">Choose Your Role</h1>

      <div className="flex flex-col gap-4 w-64">
        <button
          onClick={() => selectRole("customer")}
          className="bg-blue-600 py-3 rounded-lg"
        >
          Customer
        </button>

        <button
          onClick={() => selectRole("retailer")}
          className="bg-green-600 py-3 rounded-lg"
        >
          Retailer
        </button>

        <button
          onClick={() => selectRole("wholesaler")}
          className="bg-purple-600 py-3 rounded-lg"
        >
          Wholesaler
        </button>
      </div>
    </div>
  );
}
