import React, { createContext, useContext, useEffect, useState } from "react";

const EnvContext = createContext();

const ENV_KEY = "apiTester_envs_v1";
const ACTIVE_ENV_KEY = "apiTester_activeEnv_v1";

export function EnvProvider({ children }) {
  const [envs, setEnvs] = useState([]);
  const [activeEnv, setActiveEnv] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(ENV_KEY);
    const active = localStorage.getItem(ACTIVE_ENV_KEY);

    if (saved) setEnvs(JSON.parse(saved));
    if (active) setActiveEnv(active);
  }, []);

  function saveEnvs(newList) {
    setEnvs(newList);
    localStorage.setItem(ENV_KEY, JSON.stringify(newList));
  }

  function setActive(name) {
    setActiveEnv(name);
    localStorage.setItem(ACTIVE_ENV_KEY, name);
  }

  return (
    <EnvContext.Provider
      value={{ envs, activeEnv, saveEnvs, setActive }}
    >
      {children}
    </EnvContext.Provider>
  );
}

export const useEnv = () => useContext(EnvContext);
