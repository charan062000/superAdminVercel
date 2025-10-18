
import React, { useMemo, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import TopNav from "../../layouts/navbar/Topnav";
import WhiteBoard from "../../layouts/WhiteBoard";
import SearchIcon from "@/assets/icons/table/SearchIcon";
import FilterIcon from "@/assets/icons/table/FilterIcon";
import ExportIcon from "@/assets/icons/table/ExportIcon";
import CsvTable from "./CsvTable";
import Filter from "../Popups/Filter";
import HoldReasonGlobal from "../Popups/Reason/HoldReason";
import RejectReasonGlobal from "../Popups/Reason/RejectReason";

import {
  setCsvData, // The action to load data from the backend
  setCsvTab,
  setCsvSearchTerm,
  setCsvCurrentPage,
} from "../../features/csv/csvSlice";

const CsvTableContainer = () => {
  const dispatch = useDispatch();

  // --- Component state for loading and modals ---
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFilterOpen, setFilterOpen] = useState(false);
  const [modalState, setModalState] = useState({
    type: null, // 'hold' or 'reject'
    isReadOnly: false,
    context: null,
  });

  // --- Data fetching logic ---
  useEffect(() => {
    const fetchCsvData = async () => {
      try {
        setLoading(true);
        // Replace this URL with your actual backend endpoint
        const response = await fetch("http://localhost:3001/api/entities");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        // Dispatch the action to store fetched data in Redux
        dispatch(setCsvData(data));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCsvData();
  }, [dispatch]); // Runs once on component mount

  // --- Get data from Redux store ---
  const { tab, allTabs, searchTerm, currentPage, rowsPerPage } = useSelector(
    (state) => state.csv
  );

  // All filtering and pagination logic remains the same
  const baseData = useMemo(() => allTabs[tab] || [], [allTabs, tab]);

  const filteredData = useMemo(() => {
    if (!searchTerm) return baseData;
    const q = searchTerm.toLowerCase();
    return baseData.filter((item) =>
      (item.name || "").toLowerCase().includes(q)
    );
  }, [baseData, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  const currentRows = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // --- Modal Handlers ---
  const openModal = (type, row, isReadOnly = false) => {
    setModalState({ type, isReadOnly, context: row });
  };

  const closeModal = () => {
    setModalState({ type: null, isReadOnly: false, context: null });
  };

  const handleConfirmAction = (action, context, reason) => {
    console.log(`${action} confirmed for:`, context.name);
    console.log("Reason:", reason);

    closeModal();
  };

  if (loading)
    return <div className="p-10 text-center text-lg">Loading data...</div>;
  if (error)
    return (
      <div className="p-10 text-center text-lg text-red-600">
        Failed to load data: {error}
      </div>
    );

  return (
    <div className="w-full">
      <WhiteBoard>
        <TopNav>CSV Management</TopNav>
        {/* Tabs */}
        <div className="flex w-[525px] h-[33px] border-b-[2px] border-[#dcdcdc]">
          {Object.keys(allTabs).map((t) => (
            <button
              key={t}
              className={`w-[183px] h-[33px] px-[35px] pb-[12px] text-center font-inter font-semibold text-[17px] text-nowrap hover:cursor-pointer${
                tab === t
                  ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
                  : "text-gray-500"
              }`}
              onClick={() => dispatch(setCsvTab(t))}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Search & Actions */}
        <div className="flex w-full h-[91px] border border-[#eaecf0] rounded-[20px] bg-white items-center justify-between px-6">
          <div>
            <p className="font-inter font-medium text-[18px] text-[#101828]">
              List of MOUs and Requests
            </p>
            <p className="font-inter text-[14px] text-[#667085]">
              Search and manage CSV entries.
            </p>
          </div>
          <div className="flex gap-[16px]">
            <div className="flex items-center border px-3 rounded-md bg-[#f9f9f9]">
              <SearchIcon />
              <input
                type="text"
                placeholder="Search by Name"
                value={searchTerm}
                onChange={(e) => dispatch(setCsvSearchTerm(e.target.value))}
                className="ml-2 bg-transparent outline-none"
              />
            </div>
            <button
              className="flex items-center gap-2 border px-4 py-2 rounded-md hover:cursor-pointer"
              onClick={() => setFilterOpen(true)}
            >
              <FilterIcon /> Filter
            </button>
            <button className="flex items-center gap-2 border px-4 py-2 rounded-md hover:cursor-pointer">
              <ExportIcon /> Export
            </button>
          </div>
        </div>

        {/* Table */}
        {currentRows.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8">
            <img src="/TableIcons/nodata.png" alt="No Data" />
          </div>
        ) : (
          <CsvTable
            data={currentRows}
            tab={tab}
            // "View Reason" buttons now open the modal in read-only mode
            onViewHoldReason={(row) => openModal("hold", row, true)}
            onViewRejectReason={(row) => openModal("reject", row, true)}
            // Action buttons open the modal in editable mode
            onHold={(row) => openModal("hold", row, false)}
            onReject={(row) => openModal("reject", row, false)}
          />
        )}

        {/* Pagination */}
        {filteredData.length > rowsPerPage && (
          <div className="flex justify-between items-center mt-4">
            <button
              onClick={() => dispatch(setCsvCurrentPage(currentPage - 1))}
              disabled={currentPage === 1}
              className="py-2 px-4 border rounded-md disabled:opacity-50 hover:cursor-pointer"
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => dispatch(setCsvCurrentPage(currentPage + 1))}
              disabled={currentPage === totalPages}
              className="py-2 px-4 border rounded-md disabled:opacity-50 hover:cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </WhiteBoard>

      {/* Render Modals based on state */}
      <HoldReasonGlobal
        isOpen={modalState.type === "hold"}
        isReadOnly={modalState.isReadOnly}
        entityName={modalState.context?.name}
        // When viewing, show the existing reason. When editing, manage reason in component state.
        value={modalState.context?.holdReason}
        onCancel={closeModal}
        onConfirm={(reason) =>
          handleConfirmAction("Hold", modalState.context, reason)
        }
      />

      <RejectReasonGlobal
        isOpen={modalState.type === "reject"}
        isReadOnly={modalState.isReadOnly}
        entityName={modalState.context?.name}
        value={modalState.context?.reason}
        onCancel={closeModal}
        onConfirm={(reason) =>
          handleConfirmAction("Reject", modalState.context, reason)
        }
      />

      {/* Filter component remains unchanged */}
      {isFilterOpen && (
        <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-white/30 z-50">
          <Filter onClose={() => setFilterOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default CsvTableContainer;
