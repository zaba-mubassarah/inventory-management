export default function Button({ children }) {
  return (
    <button className="px-4 py-2 rounded-lg bg-primary text-white">
      {children}
    </button>
  );
}
