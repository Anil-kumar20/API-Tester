import React, { useEffect } from "react";
import Editor from "@monaco-editor/react";

export default function JsonEditor({
  value,
  onChange,
  height = "250px",
  id = "json-editor",
  name = "json-editor",
}) {
  useEffect(() => {
    const sanitizeMonacoTextareas = () => {
      document.querySelectorAll("textarea").forEach((el) => {
        const cls = el.className || "";

        // Only target Monaco internal textareas
        if (
          cls.includes("ime") ||
          cls.includes("inputarea") ||
          el.parentElement?.className?.includes("monaco")
        ) {
          // Fix Chrome autofill warning
          el.removeAttribute("id");
          el.removeAttribute("name");
          el.removeAttribute("autocomplete");

          el.setAttribute("role", "presentation");
          el.setAttribute("aria-hidden", "true");
          el.setAttribute("tabindex", "-1");

          // Fully hide it
          el.style.display = "none";
          el.style.width = "0px";
          el.style.height = "0px";
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
        }
      });
    };

    // Run once
    sanitizeMonacoTextareas();

    // Observe dynamic additions
    const observer = new MutationObserver(sanitizeMonacoTextareas);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="border rounded position-relative">

      {/* Real hidden field to satisfy browser autofill */}
      <input
        id={id}
        name={name}
        type="text"
        readOnly
        value={value}
        style={{ position: "absolute", opacity: 0, height : 0, pointerEvents: "none" }}
      />

      <Editor
        height={height}
        defaultLanguage="json"
        theme="vs-dark"
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          wordWrap: "on",
        }}
      />
    </div>
  );
}
