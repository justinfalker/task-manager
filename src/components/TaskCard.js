export default function TaskCard({ title, done }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded border p-3">
      <span className={done ? "line-through text-gray-400" : "text-gray-900"}>
        {title}
      </span>

      {done && (
        <span className="text-xs font-bold text-green-600">
          Done
        </span>
      )}
    </div>
  );
}