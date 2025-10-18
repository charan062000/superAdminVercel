import React, { useState, useRef, useEffect } from "react";

// Reusable Dropdown for CSV Files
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

  if (!csvs || csvs.length === 0) return <span>-</span>;

  const handleDelete = (e, csvName) => {
    e.stopPropagation();
    console.log(
      `Delete clicked for: ${csvName} in row: ${rowId}, ext: ${extKey}`
    );
    onCsvDelete(rowId, extKey, csvName);
    if (csvs.length <= 1) setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Main button to open dropdown */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 font-medium p-1"
      >
        <span>{`${csvs.length} CSV(s)`}</span>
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

      {/* Dropdown Menu */}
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
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const CsvTable = ({
  data,
  tab,
  onToggleExt1,
  onToggleExt2,
  onViewHoldReason,
  onViewRejectReason,
  onCsvDelete,
}) => {
  const isAll = tab === "All CSV";
  const isHold = tab === "Hold CSV";
  const isRejected = tab === "Rejected CSV";

  const StatusPillButton = ({ status, onClick }) => {
    const s = (status || "").toLowerCase();
    const base = "inline-flex items-center gap-1 rounded-[16px] px-2 py-[2px]";
    if (s === "pending") {
      return (
        <button
          onClick={onClick}
          className={`${base} bg-[#FFEDEE]`}
          title="Click to mark as Received"
        >
          <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#FF5E67]" />
          <span className="font-inter text-[12px] text-[#364254]">Pending</span>
        </button>
      );
    }
    if (s === "received") {
      return (
        <button
          onClick={onClick}
          className={`${base} bg-[#ECFDF3]`}
          title="Click to mark as Pending"
        >
          <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#14BA6D]" />
          <span className="font-inter text-[12px] text-[#667085]">
            Received
          </span>
        </button>
      );
    }
    return <span className="text-[12px] text-[#667085]">-</span>;
  };

  const groupHeadCls =
    "px-[16px] h-[44px] text-left font-inter font-semibold text-[12px] tracking-wide align-middle";
  const subHeadCls =
    "h-[34px] px-[12px] text-left font-inter font-medium text-[12px] text-[#667085] bg-[#FCFCFD] align-middle border-r border-[#EAECF0]";
  const cellCls = "px-[12px] py-[10px] text-[#101828] text-nowrap";

  const columns = [
    { label: "Uploaded CSV", width: 220 },
    { label: "Start Date", width: 150 },
    { label: "End Date", width: 150 },
    { label: "Services", width: 120 },
    { label: "Total Users", width: 140 },
    { label: "Price per User", width: 150 },
    { label: "Transaction ID", width: 150 },
    { label: "Payment Status", width: 160 },
  ];

  const renderExtCols = (ext, isExt1, row) => (
    <>
      <td className={cellCls}>
        <CsvDropdown
          csvs={ext.uploadedCsv}
          onCsvDelete={onCsvDelete}
          rowId={row.id}
          extKey={ext.key}
        />
      </td>
      <td className={cellCls}>{ext.startDate || "-"}</td>
      <td className={cellCls}>{ext.endDate || "-"}</td>
      <td className={cellCls}>{ext.services ?? "-"}</td>
      <td className={cellCls}>{ext.totalUsers ?? "-"}</td>
      <td className={cellCls}>{ext.pricePerUser ?? "-"}</td>
      <td className={cellCls}>{ext.transactionId ?? "-"}</td>
      <td className={cellCls}>
        <StatusPillButton
          status={ext.paymentStatus}
          onClick={() => (isExt1 ? onToggleExt1?.(row) : onToggleExt2?.(row))}
        />
      </td>
    </>
  );

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-md mt-4">
      <table className="min-w-full table-fixed text-sm font-light text-gray-700">
        <thead className="bg-[#FCFCFD] font-inter border-b border-[#EAECF0]">
          <tr className="whitespace-nowrap">
            <th rowSpan={2} className={`${groupHeadCls} w-[220px]`}>
              Name
            </th>
            <th rowSpan={2} className={`${groupHeadCls} w-[160px]`}>
              Type
            </th>
            <th rowSpan={2} className={`${groupHeadCls} w-[200px]`}>
              Code / Industry Type
            </th>

            {isAll && (
              <th
                colSpan={3}
                className={`${groupHeadCls} bg-[#336EE7] text-white`}
              >
                Default MOU CSV
              </th>
            )}

            {!isRejected && (
              <th
                colSpan={isHold ? columns.length + 1 : columns.length}
                className={`${groupHeadCls} bg-[#47B944] text-white`}
              >
                Extend CSV 1
              </th>
            )}

            <th
              colSpan={
                isRejected
                  ? columns.length + 1
                  : isHold
                  ? columns.length + 1
                  : columns.length
              }
              className={`${groupHeadCls} bg-[#7713C5] text-white`}
            >
              Extend CSV 2
            </th>
          </tr>

          <tr className="whitespace-nowrap">
            {isAll && (
              <>
                <th className={subHeadCls} style={{ width: 190 }}>
                  Uploaded CSV
                </th>
                <th className={subHeadCls} style={{ width: 150 }}>
                  User Uploaded
                </th>
                <th className={subHeadCls} style={{ width: 140 }}>
                  Pending User
                </th>
              </>
            )}

            {!isRejected &&
              columns.map((c, i) => (
                <th
                  key={`e1-${i}`}
                  className={subHeadCls}
                  style={{ width: c.width }}
                >
                  {c.label}
                </th>
              ))}

            {isHold && !isRejected && (
              <th className={subHeadCls} style={{ width: 160 }}>
                Reason
              </th>
            )}

            {columns.map((c, i) => (
              <th
                key={`e2-${i}`}
                className={subHeadCls}
                style={{ width: c.width }}
              >
                {c.label}
              </th>
            ))}

            {isHold && (
              <th className={subHeadCls} style={{ width: 160 }}>
                Reason
              </th>
            )}
            {isRejected && (
              <th className={subHeadCls} style={{ width: 190 }}>
                Reject Reason
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {data.map((row, idx) => {
            const d = row.defaultCsv || {};
            const e1 = row.extendedCsv1 || {};
            const e2 = row.extendedCsv2 || {};

            return (
              <tr
                key={idx}
                className="border-b border-[#EAECF0] bg-white hover:bg-gray-50 transition-all font-inter"
              >
                <td className={cellCls}>{row.name || "-"}</td>
                <td className={cellCls}>{row.type || "-"}</td>
                <td className={cellCls}>{row.codeIndustry || "-"}</td>

                {isAll && (
                  <>
                    <td className={cellCls}>{d.uploadedCsv || "-"}</td>
                    <td className={cellCls}>{d.userUploaded ?? "-"}</td>
                    <td className={cellCls}>{d.pendingUser ?? "-"}</td>
                  </>
                )}

                {!isRejected && renderExtCols(e1, true, row)}

                {isHold && !isRejected && (
                  <td className={cellCls}>
                    <button
                      onClick={() => onViewHoldReason?.(row)}
                      className="min-w-[120px] h-[28px] bg-[#f2f4f7] rounded-full px-3 text-[#364254] text-[12px]"
                    >
                      View Reason
                    </button>
                  </td>
                )}

                {renderExtCols(e2, false, row)}

                {isHold && (
                  <td className={cellCls}>
                    <button
                      onClick={() => onViewHoldReason?.(row)}
                      className="min-w-[120px] h-[28px] bg-[#f2f4f7] rounded-full px-3 text-[#364254] text-[12px]"
                    >
                      View Reason
                    </button>
                  </td>
                )}

                {isRejected && (
                  <td className={cellCls}>
                    <button
                      onClick={() => onViewRejectReason?.(row)}
                      className="min-w-[120px] h-[28px] bg-[#f2f4f7] rounded-full px-3 text-[#364254] text-[12px]"
                    >
                      View Reason
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CsvTable;
