import StatusBadge from './StatusBadge.jsx';
const backend = 'http://localhost:5000';


export default function ComplaintCard({ complaint, onDelete, onStatusChange }) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row justify-between items-start space-y-2 md:space-y-0 md:space-x-4">
      {/* Complaint Info */}
      <div className="flex-1">
        <div className="text-sm text-gray-500">{complaint.category.toUpperCase()}</div>
        <div className="font-semibold text-lg">{complaint.title}</div>
        <div className="text-gray-700 mt-1">{complaint.description}</div>

        {/* ✅ Clickable image thumbnail */}
        {complaint.image_url && (
  <a href={`${backend}${complaint.image_url}`} target="_blank" rel="noopener noreferrer">
    <img
      src={`${backend}${complaint.image_url}`}
      alt="evidence"
      className="mt-2 w-32 h-32 object-cover rounded border cursor-pointer"
    />
  </a>
)}

        <div className="mt-2">
          <StatusBadge status={complaint.status} />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col space-y-2">
        {onStatusChange && (
          <select
            className="border rounded p-1"
            value={complaint.status}
            onChange={(e) => onStatusChange(complaint.id, e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        )}
        {onDelete && (
          <button
            className="px-2 py-1 bg-red-600 text-white rounded"
            onClick={() => onDelete(complaint.id)}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
