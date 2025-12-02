import React, { useState } from "react";

/**
 * Props:
 * - show (bool)
 * - onClose () => void
 * - collections (array)
 * - onCreateCollection(name) => Promise -> returns created collection
 * - onSave({ collection_id, item }) => Promise
 */
export default function CollectionSaveModal({
  show,
  onClose,
  collections = [],
  onCreateCollection,
  onSave,
}) {
  const [selectedCollection, setSelectedCollection] = useState(
    collections.length ? collections[0].id : ""
  );
  const [newName, setNewName] = useState("");
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);

  // when collections change, preselect first
  React.useEffect(() => {
    if (!collections || collections.length === 0) {
      setSelectedCollection("");
    } else {
      setSelectedCollection((prev) =>
        prev ? prev : collections[0].id
      );
    }
  }, [collections]);

  async function handleCreate() {
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const created = await onCreateCollection(newName.trim());
      // select new collection
      setSelectedCollection(created.id);
      setNewName("");
    } catch (err) {
      // parent handles toast/errors
    } finally {
      setCreating(false);
    }
  }

  async function handleSave() {
    if (!selectedCollection) return;
    setSaving(true);
    try {
      await onSave({
        collection_id: selectedCollection,
        item: {
          title: title || null,
        },
      });
      onClose();
    } catch (err) {
      // parent handles toast
    } finally {
      setSaving(false);
    }
  }

  if (!show) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="modal-backdrop fade show"
        style={{ zIndex: 1050 }}
      />
      {/* Modal */}
      <div
        className="modal d-block"
        tabIndex="-1"
        style={{ zIndex: 1060 }}
        aria-modal="true"
        role="dialog"
      >
        <div className="modal-dialog modal-sm modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Save Request to Collection</h5>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">
              <label className="form-label mb-1">Choose collection</label>
              <select
                className="form-select mb-3"
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
              >
                <option value="">-- select collection --</option>
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <div className="mb-2">
                <label className="form-label mb-1">New collection</label>
                <div className="input-group">
                  <input
                    className="form-control"
                    placeholder="Create new collection"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                  <button
                    className="btn btn-outline-primary"
                    onClick={handleCreate}
                    disabled={creating || !newName.trim()}
                  >
                    {creating ? "…" : "Create"}
                  </button>
                </div>
              </div>

              <div>
                <label className="form-label mb-1">Title (optional)</label>
                <input
                  className="form-control"
                  placeholder="e.g., Create user - POST /users"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={saving || !selectedCollection}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Saving…
                  </>
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
