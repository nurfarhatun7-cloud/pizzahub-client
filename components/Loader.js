export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-gray-600">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-red-200 border-t-red-600" />
      <span>{text}</span>
    </div>
  );
}