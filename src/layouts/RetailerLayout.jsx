import Sidebar from "../components/Sidebar";

export default function RetailerLayout({ children }) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-6 w-full bg-gray-900 min-h-screen text-white">
        {children}
      </div>
    </div>
  );
}
