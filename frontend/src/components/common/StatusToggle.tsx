import { useState } from "react";

// 🔘 Reusable Toggle Component with Clickable Badge
export default function StatusToggle({ defaultStatus = true, onChange }) {
  const [isActive, setIsActive] = useState(defaultStatus);

  const toggleStatus = () => {
    const newStatus = !isActive;
    setIsActive(newStatus);
    if (onChange) onChange(newStatus);
  };

  return (
    <div className="inline-flex items-center space-x-2">
      {/* Toggle Switch */}
      {isActive}
      {/* <button
        onClick={toggleStatus}
        className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors ${
          isActive ? "bg-green-500" : "bg-gray-300"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
            isActive ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button> */}

      {/* Clickable Badge */}
      <button
        onClick={toggleStatus}
        className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${isActive
            ? "bg-green-100 text-green-700 hover:bg-green-200"
            : "bg-gray-200 text-gray-600 hover:bg-gray-300"
          }`}
      >
        {isActive ? "Active" : "Inactive"}
      </button>
    </div>
  );
}
