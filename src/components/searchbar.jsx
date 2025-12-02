export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search jobs..."
      onChange={(e) => onSearch(e.target.value)}
      className="w-full max-w-md mx-auto block px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
    />
  );
}

