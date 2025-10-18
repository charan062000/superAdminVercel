import React, { useState, useRef, useEffect } from "react";

// This component is now in its own file to be easily reused across different tables.
// The delete button is conditional based on the onCsvDelete prop.
const CsvDropdown = ({ csvs, onCsvDelete, rowId, extKey }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!csvs || csvs.length === 0) {
    return <span>-</span>;
  }

  const handleDelete = (e, csvName) => {
    e.stopPropagation(); // Prevent dropdown from closing
    // Ensure the onCsvDelete function exists before calling it
    if (onCsvDelete) {
      console.log(
        `Delete clicked for: ${csvName} in row: ${rowId}, ext: ${extKey}`
      );
      onCsvDelete(rowId, extKey, csvName);
    }
    // If it's the last file, close the dropdown
    if (csvs.length <= 1) {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Main button to open dropdown, showing the count of files */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium p-1"
      >
        <span>{`${csvs.length} CSV(s)`}</span>
        {/* Chevron icon to indicate dropdown */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-4 w-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* The dropdown menu with all CSVs */}
      {isOpen && (
        <div className="absolute z-10 top-full mt-1 w-max max-w-xs bg-white border border-gray-200 rounded-md shadow-lg">
          <ul className="py-1">
            {csvs.map((csv, index) => (
              <li
                key={index}
                className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <span className="truncate" title={csv}>
                  {csv}
                </span>
                {/* The delete button is now rendered conditionally */}
                {onCsvDelete && (
                  <button
                    onClick={(e) => handleDelete(e, csv)}
                    className="ml-4 text-red-500 hover:text-red-700"
                    title={`Delete ${csv}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CsvDropdown;
