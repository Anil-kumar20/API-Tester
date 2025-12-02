import React, { useEffect, useState } from "react";
import { createCollection, getCollections, deleteCollection } from "../services/collectionsService";
import { useToast } from "../context/ToastContext";

export default function CollectionsPage() {
  const [collections, setCollections] = useState([]);
  const [name, setName] = useState("");
  const { showToast } = useToast();

  async function load() {
    try {
      const data = await getCollections();
      setCollections(data || []);
    } catch (err) {
      showToast("danger", "Failed to load collections");
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate() {
    if (!name.trim()) return;
    try {
      await createCollection({ name });
      setName("");
      await load();
      showToast("success", "Collection created");
    } catch (err) {
      showToast("danger", "Create failed");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this collection?")) return;
    try {
      await deleteCollection(id);
      await load();
      showToast("success", "Deleted");
    } catch (err) {
      showToast("danger", "Delete failed");
    }
  }

  return (
    <div className="container mt-4">
      <h3>Collections</h3>

      <div className="card mb-3 p-3">
        <div className="d-flex gap-2">
          <input className="form-control" placeholder="New collection name" value={name} onChange={e=>setName(e.target.value)} />
          <button className="btn btn-primary" onClick={handleCreate}>Create</button>
        </div>
      </div>

      <div>
        {collections.map(c => (
          <div key={c.id} className="card mb-2 p-3 d-flex justify-content-between align-items-center">
            <div>
              <strong>{c.name}</strong>
              <div className="text-muted small">{new Date(c.created_at).toLocaleString()}</div>
            </div>
            <div>
              <a className="btn btn-outline-primary me-2" href={`/collections/${c.id}`}>Open</a>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
