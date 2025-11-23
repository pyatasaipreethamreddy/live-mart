export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-gray-800 p-4 rounded hover:bg-gray-700 cursor-pointer transition"
    >
      <img
        src={product.image}
        className="h-40 w-full object-cover rounded"
        alt=""
      />
      <h2 className="text-xl mt-2 font-semibold">{product.name}</h2>
      <p className="text-gray-300">₹{product.price}</p>
    </div>
  );
}
