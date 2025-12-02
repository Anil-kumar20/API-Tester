import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCollectionItems, addCollectionItem } from "../services/collectionsService";
import { useToast } from "../context/ToastContext";

export default function CollectionDetail() {
  const { id } = useParams();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", url: "", method: "GET", headers: {}, params: {}, body: "" });
  const { showToast } = useToast();

  async function load() {
    try {
      const data = await getCollectionItems(id);
      setItems(data || []);
    } catch (err) {
      showToast("danger", "Failed to load items");
    }
  }

  useEffect(() => { load(); }, [id]);

  async function handleAdd() {
    try {
      await addCollectionItem(id, form);
      setForm({ title: "", url: "", method: "GET", headers: {}, params: {}, body: "" });
      await load();
      showToast("success", "Saved");
    } catch (err) {
      showToast("danger", "Save failed");
    }
  }

  return (
    <div className="container mt-4">
      <h3>Collection</h3>

      <div className="card p-3 mb-3">
        <input className="form-control mb-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        <input className="form-control mb-2" placeholder="URL" value={form.url} onChange={e=>setForm({...form,url:e.target.value})} />
        <select className="form-select mb-2" value={form.method} onChange={e=>setForm({...form,method:e.target.value})}>
          <option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option>
        </select>
        <textarea className="form-control mb-2" placeholder='Body (JSON)' value={form.body} onChange={e=>setForm({...form,body:e.target.value})} rows={3} />
        <div className="d-flex gap-2">
          <button className="btn btn-primary" onClick={handleAdd}>Add to collection</button>
        </div>
      </div>

      <div>
        {items.map(it => (
          <div key={it.id} className="card mb-2 p-3 d-flex justify-content-between align-items-center">
            <div>
              <strong>{it.title || it.url}</strong>
              <div className="small text-muted">{it.method}</div>
            </div>
            <div>
              <button className="btn btn-outline-secondary me-2" onClick={()=>{ /* optionally prefill RequestForm via routing or state */ }}>Use</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
