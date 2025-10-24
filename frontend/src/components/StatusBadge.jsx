const colors = {
  pending: 'bg-yellow-100 text-yellow-800',
  in_progress: 'bg-blue-100 text-blue-800',
  resolved: 'bg-green-100 text-green-800',
};

export default function StatusBadge({ status }) {
  return <span className={`px-2 py-1 rounded text-xs ${colors[status]}`}>{status.replace('_', ' ')}</span>;
}
