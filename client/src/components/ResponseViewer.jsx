import React from 'react';
import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import json from 'react-syntax-highlighter/dist/esm/languages/hljs/json';
import { atomOneLight } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import JsonEditor from "./JsonEditor";

SyntaxHighlighter.registerLanguage('json', json);

export default function ResponseViewer({ response }) {

  if (!response) return <div className="text-muted">No response yet</div>;
  if (response.error) return <div className="text-danger">Error: {response.error}</div>;

  return (
    <div className="card shadow-sm">
      <div className="card-body">

        {/* STATUS */}
        <div className="d-flex gap-4 mb-3">
          <div>Status: <strong>{response.status}</strong></div>
          <div>Time: <strong>{response.durationMs} ms</strong></div>
        </div>

        {/* HEADERS */}
        <details className="mb-3">
          <summary className="fw-bold">Headers</summary>
          <pre className="bg-light p-3 rounded mt-2">
            {JSON.stringify(response.headers, null, 2)}
          </pre>
        </details>

        {/* BODY */}
        <div className="mt-3">
  <div className="mb-2 fw-semibold">Response Body</div>

  <JsonEditor
    value={pretty}
    onChange={() => {}}
    height="300px"
  />
</div>


      </div>
    </div>
  );
}
