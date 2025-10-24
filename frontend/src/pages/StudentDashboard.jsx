import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios.js';
import FilterBar from '../components/FilterBar.jsx';
import ComplaintCard from '../components/ComplaintCard.jsx';

export default function StudentDashboard() {
  const [list, setList] = useState([]);
  const [filters, setFilters] = useState({ category: '', status: '' });
  const [form, setForm] = useState({
    category: 'mess',
    title: '',
    description: '',
    image: null, // ✅ use image (not image_url)
  });
  const [loading, setLoading] = useState(false);

  // Filter complaints by category & status
  const filtered = useMemo(
    () =>
      list.filter(
        (c) =>
          (!filters.category || c.category === filters.category) &&
          (!filters.status || c.status === filters.status)
      ),
    [list, filters]
  );

  // Load complaints
  const load = async () => {
    try {
      const { data } = await api.get('/complaints/my');
      setList(data);
    } catch (err) {
      console.error('Failed to load complaints:', err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Create complaint
  const create = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append('category', form.category);
    formData.append('title', form.title);
    formData.append('description', form.description);
    if (form.image) formData.append('image', form.image);

    const { data } = await api.post('/complaints', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    setList([data, ...list]);
    setForm({ category: 'mess', title: '', description: '', image: null });
  } catch (err) {
    console.error('Error submitting complaint:', err);
    alert(
      'Error submitting complaint: ' +
        (err.response?.data?.message || err.message || 'Unknown error')
    );
  }
};


  // Delete complaint
  const remove = async (id) => {
    try {
      await api.delete(`/complaints/${id}`);
      setList((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error('Error deleting complaint:', err);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">New Complaint</h2>
          <form onSubmit={create} className="space-y-2">
            <select
              className="border p-2 w-full rounded"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="mess">Mess</option>
              <option value="hostel">Hostel</option>
              <option value="water">Water</option>
              <option value="wifi">WiFi</option>
              <option value="other">Other</option>
            </select>

            <input
              className="border p-2 w-full rounded"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />

            <textarea
              className="border p-2 w-full rounded"
              placeholder="Description"
              rows="4"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />

            <input
              type="file"
              accept="image/*"
              className="border p-2 w-full rounded"
              onChange={(e) =>
                setForm({ ...form, image: e.target.files[0] || null })
              }
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full ${
                loading ? 'bg-gray-500' : 'bg-gray-800'
              } text-white py-2 rounded`}
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>

      <div className="md:col-span-2 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">My Complaints</h2>
          <FilterBar value={filters} onChange={setFilters} />
        </div>

        {filtered.map((c) => (
          <ComplaintCard key={c.id} complaint={c} onDelete={remove} />
        ))}
      </div>
    </div>
  );
}
