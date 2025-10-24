import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios.js';
import StatusBadge from '../components/StatusBadge.jsx';

export default function ComplaintDetail() {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/complaints');
        setComplaint(data.find((c) => String(c.id) === String(id)) || null);
      } catch (err) {
        console.error('Failed to load complaint:', err);
      }
    };
    load();
  }, [id]);

  if (!complaint) return <div>Loading...</div>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="text-sm text-gray-500">{complaint.category.toUpperCase()}</div>
      <div className="text-2xl font-semibold">{complaint.title}</div>
      <div className="mt-2 text-gray-700">{complaint.description}</div>
      <div className="mt-3">
        <StatusBadge status={complaint.status} />
      </div>

      {/* ✅ Clickable uploaded image */}
      {complaint.image_url && (
        <a
          href={complaint.image_url}          // link to full image
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={complaint.image_url}        // thumbnail / inline image
            alt="evidence"
            className="mt-4 w-full max-w-md object-cover rounded border cursor-pointer"
          />
        </a>
      )}
    </div>
  );
}
