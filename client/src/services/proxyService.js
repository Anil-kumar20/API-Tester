import API from "./api";

/**
 * Replace {{VARIABLE}} placeholders using the active environment.
 * Works for URL, Headers, Params, and JSON body.
 */
export function applyEnvVars(str, activeEnv, envs) {
  if (!str || typeof str !== "string") return str;
  if (!activeEnv) return str;

  const env = envs.find((e) => e.name === activeEnv);
  if (!env) return str;

  let updated = str;

  env.vars.forEach((v) => {
    if (!v.key) return;
    const pattern = new RegExp(`{{${v.key}}}`, "g");
    updated = updated.replace(pattern, v.value);
  });

  return updated;
}

/**
 * Sends the API request to backend /proxy.
 * Handles errors safely without crashing app.
 */
export async function sendProxyRequest(payload) {
  try {
    const res = await API.post("/proxy", payload, { timeout: 20000 });
    return res.data;
  } catch (err) {
    // Return error to UI in a readable way
    return {
      error:
        err?.response?.data?.error ||
        err?.response?.data ||
        err.message ||
        "Unknown error",
      status: err?.response?.status || null,
    };
  }
}
