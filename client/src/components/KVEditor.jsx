import React from 'react';

export default function KVEditor({ rows, setRows, placeholder = 'Key', idPrefix = 'kv' }) {
  const update = (i, key, value) => {
    const copy = [...rows];
    copy[i] = { key, value };
    setRows(copy);
  };

  const add = () => setRows([...rows, { key: '', value: '' }]);
  const remove = (i) => setRows(rows.filter((_, idx) => idx !== i));

  return (
    <div className="mt-3">
      {rows.map((r, i) => (
        <div className="row g-2 mb-2" key={i}>

          <div className="col-md-5">
            <input
              id={`${idPrefix}-key-${i}`}
              name={`${idPrefix}-key-${i}`}
              className="form-control"
              placeholder={placeholder}
              value={r.key}
              onChange={(e) => update(i, e.target.value, r.value)}
            />
          </div>

          <div className="col-md-5">
            <input
              id={`${idPrefix}-value-${i}`}
              name={`${idPrefix}-value-${i}`}
              className="form-control"
              placeholder="Value"
              value={r.value}
              onChange={(e) => update(i, r.key, e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <button
              type="button"
              id={`${idPrefix}-remove-${i}`}
              name={`${idPrefix}-remove-${i}`}
              onClick={() => remove(i)}
              className="btn btn-outline-danger w-100"
            >
              ×
            </button>
          </div>

        </div>
      ))}

      {/* FIXED: Add button with id, name, type */}
      <button
        type="button"
        id={`${idPrefix}-add-btn`}
        name={`${idPrefix}-add-btn`}
        className="btn btn-link p-0"
        onClick={add}
      >
        + add
      </button>
    </div>
  );
}
