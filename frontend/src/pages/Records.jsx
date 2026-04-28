// src/pages/Records.jsx

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/Api';

function Records() {

  const [records, setRecords]   = useState([]);  // all records from backend
  const [editId, setEditId]     = useState(null); // _id of record being edited
  const [editData, setEditData] = useState({ ServiceDate: '' });
  const [message, setMessage]   = useState('');
  const [error, setError]       = useState('');

  // Load all records when the page opens
  useEffect(() => { 
    loadRecords();
 }, []);

  const loadRecords = async () => {
    try {
      const res = await API.get('/service-records');
      setRecords(res.data.data || []);
    } catch (err) {
      setError('Failed to load records');
    }
  };

  // ── DELETE ────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    // window.confirm shows a 'Are you sure?' dialog
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    try {
      // DELETE /api/service-records/:id
      await API.delete(`/service-records/${id}`);
      setMessage('Record deleted successfully');

      // Reload the list to reflect the deletion
      loadRecords();
    } catch (err) {
      setError('Failed to delete record');
    }
};

  // ── START EDIT ────────────────────────────────────────────────
  // Clicking Edit sets the editId and fills editData with current values
  const startEdit = (record) => {
    setEditId(record._id);
    setEditData({ ServiceDate: record.ServiceDate?.substring(0, 10) || '' });
  };

  // ── SAVE UPDATE ───────────────────────────────────────────────
  const handleUpdate = async () => {
    try {
      // PUT /api/service-records/:id
      await API.put(`/service-records/${editId}`, editData);
      setMessage('Record updated successfully');
      setEditId(null); // Close edit mode
      loadRecords();  // Refresh list
    } catch (err) {
      setError('Failed to update record');
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ padding: '32px', maxWidth: '960px', margin: '0 auto' }}>
        <h2 style={{ color: '#1F4E79' }}>Service Records</h2>
        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error   && <p style={{ color: 'red'   }}>{error}</p>}

        {records.length === 0 ? (
          <p style={{ color: '#666' }}>No records found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#1F4E79', color: 'white' }}>
                {['Record #', 'Car Plate', 'Service', 'Date', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '10px 12px', textAlign: 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.map((r, i) => (
                <tr key={r._id} style={{ background: i % 2 === 0 ? '#f9f9f9' : 'white', borderBottom: '1px solid #e0e0e0' }}>
                  <td style={{ padding: '10px 12px' }}>{r.RecordNumber}</td>

                  {/* r.CarPlate is populated — it is the full Car object, not just the ID */}
<td style={{ padding: '10px 12px' }}>{r.CarPlate?.PlateNumber || '—'}</td>

                  {/* r.ServiceCode is populated — it is the full Service object */}
                  <td style={{ padding: '10px 12px' }}>{r.ServiceCode?.ServiceName || '—'}</td>

                  <td style={{ padding: '10px 12px' }}>
                    {/* Show edit input OR the date text */}
                    {editId === r._id ? (
                      <input type='date' value={editData.ServiceDate}
                        onChange={(e) => setEditData({ ...editData, ServiceDate: e.target.value })}
                        style={{ padding: '6px', border: '1px solid #ccc', borderRadius: '4px' }} />
                    ) : (
                      r.ServiceDate?.substring(0, 10) || '—'
                    )}
                  </td>

                  <td style={{ padding: '10px 12px' }}>
                    {editId === r._id ? (
                      <>
                        <button onClick={handleUpdate}
                          style={{ background: '#375623', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' }}>
                          Save
                        </button>
                        <button onClick={() => setEditId(null)}
                          style={{ background: '#666', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(r)}
                          style={{ background: '#2E75B6', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' }}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(r._id)}
                          style={{ background: '#C00000', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>
                          Delete
                        </button>
                      </>
                    )}
</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Records;
