// LoadingContext.js
import React, { createContext, useState, useContext } from "react";

interface LoaderContextType {
  loadingCount: number;
  showLoader: (value: boolean) => void;
  hideLoader: (value: boolean) => void;
}
const LoadingContext = createContext<LoaderContextType | null>(null);

export const LoadingProvider = ({ children }) => {
  const [loadingCount, setLoadingCount] = useState(0);

  const showLoader = () => setLoadingCount((prev) => prev + 1);
  const hideLoader = () => setLoadingCount((prev) => Math.max(prev - 1, 0));

  return (
    <LoadingContext.Provider value={{ loadingCount, showLoader, hideLoader }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => useContext(LoadingContext);
