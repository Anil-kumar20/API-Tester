import React, { useState } from "react";
import { useEnv } from "../context/EnvContext";

export default function EnvironmentsPage() {
  const { envs, activeEnv, saveEnvs, setActive } = useEnv();

  const [envName, setEnvName] = useState("");
  const [vars, setVars] = useState([{ key: "", value: "" }]);

  function addEnv() {
    if (!envName.trim()) return;
    const newEnv = { name: envName, vars };
    saveEnvs([...envs, newEnv]);
    setEnvName("");
    setVars([{ key: "", value: "" }]);
  }

  function updateVar(i, key, value) {
    const copy = [...vars];
    copy[i] = { key, value };
    setVars(copy);
  }

  function addVar() {
    setVars([...vars, { key: "", value: "" }]);
  }

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">Environment Variables</h3>

      {/* CREATE NEW ENV */}
      <div className="card mb-4">
        <div className="card-body">
          <h5>Create Environment</h5>

          <input
            placeholder="Environment Name (ex: Development)"
            className="form-control mb-3"
            value={envName}
            onChange={(e) => setEnvName(e.target.value)}
          />

          {vars.map((v, i) => (
            <div className="row g-2 mb-2" key={i}>
              <div className="col">
                <input
                  className="form-control"
                  placeholder="Key"
                  value={v.key}
                  onChange={(e) => updateVar(i, e.target.value, v.value)}
                />
              </div>
              <div className="col">
                <input
                  className="form-control"
                  placeholder="Value"
                  value={v.value}
                  onChange={(e) => updateVar(i, v.key, e.target.value)}
                />
              </div>
            </div>
          ))}

          <button className="btn btn-sm btn-outline-primary me-2" onClick={addVar}>
            + Add Variable
          </button>

          <button className="btn btn-primary" onClick={addEnv}>
            Save Environment
          </button>
        </div>
      </div>

      {/* LIST ENVIRONMENTS */}
      <div className="card">
        <div className="card-body">
          <h5>Saved Environments</h5>

          {envs.map((e) => (
            <div
              key={e.name}
              className="d-flex justify-content-between align-items-center border rounded p-2 mb-2"
            >
              <div>
                <strong>{e.name}</strong>
                {activeEnv === e.name && (
                  <span className="badge bg-success ms-2">Active</span>
                )}
              </div>

              <button
                className="btn btn-sm btn-outline-success"
                onClick={() => setActive(e.name)}
              >
                Set Active
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
