// ===========================
// src/components/GlobalSpinner.tsx
// ===========================
import { useLoader } from "../../context/LoaderContext";

const GlobalSpinner = () => {
  const { loading } = useLoader();

  if (!loading) return null;

  /*return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-white border-t-transparent"></div>

        <p className="text-sm font-medium text-white">Loading...</p>
      </div>
    </div>
  );*/
  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 rounded-2xl bg-white/90 shadow-2xl flex flex-col items-center gap-3 min-w-[140px]">
          {/* Spinner SVG */}
          <svg
            className="w-12 h-12 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <circle
              className="opacity-20"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-100"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <div className="text-sm font-medium text-gray-700">Loading...</div>
        </div>
      </div>
    </>
  );
};

export default GlobalSpinner;
