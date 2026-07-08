// ===========================
// src/context/LoaderContext.tsx
// ===========================
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";

interface LoaderContextType {
  loading: boolean;
  showLoader: () => void;
  hideLoader: () => void;
}

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

export const LoaderProvider = ({ children }: { children: ReactNode }) => {
  const [requestCount, setRequestCount] = useState(0);

  const showLoader = useCallback(() => {
    setRequestCount((prev) => prev + 1);
  }, []);

  const hideLoader = useCallback(() => {
    setRequestCount((prev) => (prev > 0 ? prev - 1 : 0));
  }, []);

  return (
    <LoaderContext.Provider
      value={{
        loading: requestCount > 0,
        showLoader,
        hideLoader,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
};

export const useLoader = () => {
  const context = useContext(LoaderContext);

  if (!context) {
    throw new Error("useLoader must be used within LoaderProvider");
  }

  return context;
};
