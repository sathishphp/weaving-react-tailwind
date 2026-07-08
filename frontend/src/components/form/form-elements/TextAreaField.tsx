import React from "react";

const TextAreaField = ({
  label,
  name,
  placeholder = "",
  value,
  onChange,
  required = false,
  className = "",
  labelClass = "",
  inputClass = "",
  errors,
  rows,
}) => {
  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-medium text-gray-700 ${labelClass}`}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${inputClass} ${errors ? "border-red-500 focus:ring-red-400" : "focus:ring-blue-400"}`}
      />
      {errors && <p className="text-red-500 text-sm mt-1">{errors}</p>}
    </div>
  );
};

export default TextAreaField;
