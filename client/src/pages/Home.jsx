import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import RequestForm from "../components/RequestForm";
import ResponseViewer from "../components/ResponseViewer";
import collections from "../data/collections";

export default function Home() {
  const [response, setResponse] = useState(null);
  const [template, setTemplate] = useState(null);

  // read route params like: /collections/user/list
  const params = useParams();
  const { type, action } = params; // type=user action=list

  useEffect(() => {
    if (type && action) {
      const t = collections[type]?.[action];
      if (t) setTemplate(t);
      else setTemplate(null);
    } else {
      setTemplate(null);
    }
  }, [type, action]);

  return (
    <>
      <Sidebar />
      <div
        className="container-fluid"
        style={{ paddingLeft : "260px", paddingTop : "70px" }}
      >
        <h2 className="fw-bold mb-3">API Tester</h2>

        {/* pass template prop to RequestForm */}
        <RequestForm template={template} onResponse={setResponse} />

        <div className="mt-4">
          <ResponseViewer response={response} />
        </div>
      </div>
    </>
  );
}
