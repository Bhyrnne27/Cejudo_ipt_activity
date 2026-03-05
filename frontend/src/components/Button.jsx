export default function Button({ children, variant = "primary", ...props }) {
  const base = "rounded-xl px-3 py-2 text-sm font-semibold";
  const styles =
    variant === "danger"
      ? "bg-red-600 text-white hover:bg-red-700"
      : variant === "ghost"
      ? "border hover:bg-gray-50"
      : "bg-black text-white hover:bg-gray-800";
  return (
    <button className={`${base} ${styles}`} {...props}>
      {children}
    </button>
  );
}