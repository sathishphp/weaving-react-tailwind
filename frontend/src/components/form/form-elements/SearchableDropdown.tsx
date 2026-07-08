import { useState, useEffect, useRef } from "react";

export interface OptionType {
  label: string;
  value: number | string;
}

interface Props {
  label?: string;
  options: OptionType[];
  value: OptionType | null;
  onChange: (value: OptionType) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  hasSearch?: boolean;
}

const SearchableDropdown: React.FC<Props> = ({
  label,
  options,
  value,
  onChange,
  error,
  placeholder = "Select...",
  required = false,
  hasSearch = true
}) => {
  const [search, setSearch] = useState<string>("");
  const [filtered, setFiltered] = useState<OptionType[]>(options);
  const [open, setOpen] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setFiltered(
      options.filter((item) =>
        item.label.toLowerCase().includes(search.toLowerCase()),
      ),
    );
  }, [search, options]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full relative" ref={dropdownRef}>
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
          {label} {required ? <span className="text-red-500">*</span> : ""}
        </label>
      )}

      <div
        className={`border rounded-lg px-3 py-2 text-sm cursor-pointer transition dark:border-gray-700 dark:bg-gray-900 dark:text-white ${error ? "border-red-500" : "border-gray-300"
          }`}
        onClick={() => setOpen(!open)}
      >
        {value ? value.label : placeholder}
      </div>

      {open && (
        <div className="absolute z-50 left-0 right-0 border mt-1 rounded-lg bg-white dark:bg-gray-900 dark:border-gray-800 shadow-lg">
          {hasSearch && (
            <input
              type="text"
              className="w-full px-3 py-2 border-b outline-none text-sm dark:bg-gray-900 dark:border-gray-800 dark:text-white"
              placeholder="Search..."
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearch(e.target.value)
              }
            />
          )}

          <ul className="max-h-40 overflow-y-auto">
            {filtered.length > 0 ? (
              filtered.map((item, index) => (
                <li
                  key={`${item.value}-${index}`}
                  className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-sm cursor-pointer dark:text-white"
                  onClick={() => {
                    onChange(item);
                    setOpen(false);
                    setSearch("");
                  }}
                >
                  {item.label}
                </li>
              ))
            ) : (
              <li className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">No results found</li>
            )}
          </ul>
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default SearchableDropdown;
