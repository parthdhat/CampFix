export default function FilterBar({ value, onChange }) {
  return (
    <div className="flex gap-2">
      <select className="border p-2 rounded" value={value.category} onChange={(e) => onChange({ ...value, category: e.target.value })}>
        <option value="">All Categories</option>
        <option value="mess">Mess</option>
        <option value="hostel">Hostel</option>
        <option value="water">Water</option>
        <option value="wifi">WiFi</option>
        <option value="other">Other</option>
      </select>
      <select className="border p-2 rounded" value={value.status} onChange={(e) => onChange({ ...value, status: e.target.value })}>
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="resolved">Resolved</option>
      </select>
    </div>
  );
}
