import { createContext, useState } from "react";

export const PromptContext = createContext();

function PromptProvider({ children }) {

  const [history, setHistory] = useState([]);

  function addPrompt(original, optimized) {

    const item = {
      id: Date.now(),
      original,
      optimized,
      date: new Date().toLocaleString(),
    };

    setHistory((prev) => [item, ...prev]);
  }

  return (
    <PromptContext.Provider
      value={{
        history,
        addPrompt,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
}

export default PromptProvider;