import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios.js';
import FilterBar from '../components/FilterBar.jsx';
import ComplaintCard from '../components/ComplaintCard.jsx';

export default function AdminDashboard() {
  const [list, setList] = useState([]);
  const [filters, setFilters] = useState({ category: '', status: '' });
  const [report, setReport] = useState(null);

  const filtered = useMemo(() =>
    list.filter((c) => (!filters.category || c.category === filters.category) && (!filters.status || c.status === filters.status)), [list, filters]);

  const load = async () => {
    const { data } = await api.get('/complaints');
    setList(data);
  };
  const loadReport = async () => {
    const { data } = await api.get('/admin/reports');
    setReport(data);
  };

  useEffect(() => { load(); loadReport(); }, []);

  const changeStatus = async (id, status) => {
    const { data } = await api.put(`/complaints/${id}/status`, { status });
    setList(list.map((c) => (c.id === id ? data : c)));
    loadReport();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded shadow flex gap-6">
        <div>
          <div className="text-gray-500 text-sm">Pending</div>
          <div className="text-2xl font-bold">{report?.summary?.pending || 0}</div>
        </div>
        <div>
          <div className="text-gray-500 text-sm">In Progress</div>
          <div className="text-2xl font-bold">{report?.summary?.in_progress || 0}</div>
        </div>
        <div>
          <div className="text-gray-500 text-sm">Resolved</div>
          <div className="text-2xl font-bold">{report?.summary?.resolved || 0}</div>
        </div>
        <div>
          <div className="text-gray-500 text-sm">Total</div>
          <div className="text-2xl font-bold">{report?.summary?.total || 0}</div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-semibold">All Complaints</h2>
        <FilterBar value={filters} onChange={setFilters} />
      </div>

      <div className="space-y-4">
        {filtered.map((c) => (
          <ComplaintCard key={c.id} complaint={c} onStatusChange={changeStatus} />
        ))}
      </div>
    </div>
  );
}
