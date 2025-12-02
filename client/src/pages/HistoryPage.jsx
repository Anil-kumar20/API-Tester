import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'apiTester_history_v1';

export default function HistoryPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    setItems(raw ? JSON.parse(raw) : []);
  }, []);

  function clearAll() {
    if (!confirm('Clear all history?')) return;
    localStorage.removeItem(STORAGE_KEY);
    setItems([]);
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Request History</h3>
        <div>
          <button className="btn btn-outline-danger me-2" onClick={clearAll}>Clear all</button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="alert alert-info">No saved history yet. Send some requests to populate history.</div>
      ) : (
        <div className="list-group">
          {items.map((h, idx) => (
            <div className="list-group-item d-flex justify-content-between align-items-start" key={h.id || idx}>
              <div>
                <div className="fw-bold">{h.method} — {h.url}</div>
                <div className="small text-muted">{new Date(h.createdAt).toLocaleString()}</div>
              </div>
              <div className="text-end">
                <div className="mb-1"><span className="badge bg-secondary">{h.responseStatus ?? '-'}</span></div>
                <div className="small text-muted">{h.durationMs ? `${h.durationMs} ms` : ''}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
