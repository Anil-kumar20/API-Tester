import React, { useState, useEffect } from "react";
import KVEditor from "./KVEditor";
import { sendProxyRequest, applyEnvVars } from "../services/proxyService";
import JsonEditor from "./JsonEditor";
import { useEnv } from "../context/EnvContext";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { saveHistoryToDB } from "../services/historyService";
import {
  getCollections,
  createCollection,
  addCollectionItem,
} from "../services/collectionsService";
import CollectionSaveModal from "./CollectionSaveModal";

// Local HISTORY key
const HISTORY_KEY = "apiTester_history_v1";

function saveHistoryEntry(entry) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift(entry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(arr.slice(0, 200)));
  } catch (err) {
    console.error("saveHistoryEntry:", err);
  }
}

export default function RequestForm({ template = null, onResponse = () => {} }) {
  // Contexts
  const { envs, activeEnv } = useEnv();
  const { showToast } = useToast();
  const { user } = useAuth();

  // Form state
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/todos/1");
  const [method, setMethod] = useState("GET");
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);
  const [params, setParams] = useState([{ key: "", value: "" }]);
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  // Collections modal
  const [collections, setCollections] = useState([]);
  const [showSaveModal, setShowSaveModal] = useState(false);

  // Login required popup
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const mapKV = (arr) =>
    arr.reduce((acc, { key, value }) => {
      if (key) acc[key] = value;
      return acc;
    }, {});

  async function loadCollections() {
    try {
      const data = await getCollections();
      setCollections(data || []);
    } catch (err) {
      console.error("loadCollections:", err);
    }
  }

  useEffect(() => {
    if (showSaveModal) loadCollections();
  }, [showSaveModal]);

  // Apply template
  useEffect(() => {
    if (!template) return;

    setUrl(template.url || "");
    setMethod(template.method || "GET");

    const headersArr = Object.entries(template.headers || {}).map(([k, v]) => ({
      key: k, value: v
    }));
    setHeaders(headersArr.length ? headersArr : [{ key: "", value: "" }]);

    const paramsArr = Object.entries(template.params || {}).map(([k, v]) => ({
      key: k, value: v
    }));
    setParams(paramsArr.length ? paramsArr : [{ key: "", value: "" }]);

    if (typeof template.body === "object") {
      setBody(JSON.stringify(template.body, null, 2));
    } else {
      setBody(template.body || "");
    }
  }, [template]);

  // SEND REQUEST
  async function handleSend() {
    setLoading(true);

    try {
      const finalUrl = applyEnvVars(url, activeEnv, envs);
      const finalBodyStr = applyEnvVars(body, activeEnv, envs);

      let parsedBody;
      try {
        parsedBody = finalBodyStr ? JSON.parse(finalBodyStr) : undefined;
      } catch {
        parsedBody = finalBodyStr;
      }

      const payload = {
        url: finalUrl,
        method,
        headers: mapKV(headers),
        params: mapKV(params),
        body: parsedBody,
      };

      const res = await sendProxyRequest(payload);
      onResponse(res);

      showToast(
        res?.error ? "danger" : "success",
        res?.error || "Request completed successfully!"
      );

      // Local history
      const entry = {
        id: Math.random().toString(36).slice(2, 9),
        url: finalUrl,
        method,
        headers: payload.headers,
        params: payload.params,
        requestBody: parsedBody,
        responseStatus: res?.status ?? null,
        responseHeaders: res?.headers ?? null,
        responseBody: res?.body ?? null,
        durationMs: res?.durationMs ?? null,
        createdAt: new Date().toISOString(),
      };

      saveHistoryEntry(entry);

      if (user) {
        await saveHistoryToDB({
          user_id: user.id,
          title: `${method} ${finalUrl}`,
          ...entry
        });
      }

    } catch (err) {
      showToast("danger", err.message);
      onResponse({ error: err.message });
    } finally {
      setLoading(false);
    }
  }

  // SAVE
  function openSave() {
    if (!user) {
      setShowLoginPopup(true);
      return;
    }
    setShowSaveModal(true);
  }

  async function handleCreateCollection(name) {
    const created = await createCollection({ name });
    await loadCollections();
    return created;
  }

  async function handleSaveToCollection({ collection_id, item }) {
    const itemPayload = {
      title: item.title || `${method} ${url}`,
      url,
      method,
      headers: mapKV(headers),
      params: mapKV(params),
      body: (() => {
        try {
          return JSON.parse(body);
        } catch {
          return body || null;
        }
      })(),
    };

    await addCollectionItem(collection_id, itemPayload);
    showToast("success", "Saved to collection");
  }

  return (
    <>
      <div className="card shadow-sm">
        <div className="card-body">

          {/* METHOD + URL ROW */}
          <div className="row g-3 align-items-end">

            <div className="col-md-2">
              <label htmlFor="method" className="form-label">Method</label>
              <select
                id="method"
                name="method"
                className="form-select"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>PATCH</option>
                <option>DELETE</option>
              </select>
            </div>

            <div className="col-md-8">
              <label htmlFor="api-url" className="form-label">Request URL</label>
              <input
                id="api-url"
                name="api-url"
                type="url"
                className="form-control"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            {/* SAVE + SEND */}
            <div className="col-md-3 d-flex gap-2">

            <button
             type="button"
             className="btn btn-primary w-50 d-flex justify-content-center align-items-center"
             onClick={openSave}
             >
              Save
            </button>

             <button
              onClick={handleSend}
              disabled={loading}
             className="btn btn-primary w-50 d-flex justify-content-center align-items-center"
             >
             {loading ? (
             <>
             <span className="spinner-border spinner-border-sm me-2" />
              Sending…
                 </>
                 ) : (
             "Send"
             )}
            </button>

             

            </div>
          </div>

          {/* HEADERS */}
          <div className="mt-4">
            <details>
              <summary className="fw-bold">Headers</summary>
              <KVEditor rows={headers} setRows={setHeaders} idPrefix="headers" />
            </details>
          </div>

          {/* PARAMS */}
          <div className="mt-3">
            <details>
              <summary className="fw-bold">Query Params</summary>
              <KVEditor rows={params} setRows={setParams} idPrefix="params" />
            </details>
          </div>

          {/* BODY */}
          <div className="mt-4">
           <label htmlFor="json-editor" className="form-label">Body (JSON)</label>
           <JsonEditor id="json-editor" name="json-editor" value={body} onChange={setBody} />
          </div>

        </div>
      </div>

      {/* SAVE MODAL */}
      <CollectionSaveModal
        show={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        collections={collections}
        onCreateCollection={handleCreateCollection}
        onSave={handleSaveToCollection}
      />

      {/* LOGIN POPUP */}
      <div className={`modal fade ${showLoginPopup ? "show d-block" : ""}`} tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Login Required</h5>
              <button className="btn-close" onClick={() => setShowLoginPopup(false)}></button>
            </div>

            <div className="modal-body">
              <p>You must be logged in to save requests to collections.</p>
            </div>

            <div className="modal-footer">
              <a href="/login" className="btn btn-primary">Login</a>
              <button className="btn btn-secondary" onClick={() => setShowLoginPopup(false)}>Cancel</button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
