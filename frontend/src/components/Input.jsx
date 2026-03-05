export default function Input({ label, ...props }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium">{label}</span>
      <input
        className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring"
        {...props}
      />
    </label>
  );
}