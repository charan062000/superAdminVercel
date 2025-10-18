import React, { useMemo, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

// Slices, Components, and Icons
import {
  setCorporateAccessData,
  setCorp_Search,
  updateCorporateAccessRow,
} from "../../features/corporateAccess/corporateAccessSlice";
import CorporateAccessTable from "./CorporateAccessTable";
import NoDataView from "../CollegeAccess/NoDataView";
import Filter from "../Popups/Filter";
import HoldReasonGlobal from "../Popups/Reason/HoldReason";
import RejectReasonGlobal from "../Popups/Reason/RejectReason";

import SearchIcon from "@/assets/icons/table/SearchIcon";
import FilterIcon from "@/assets/icons/table/FilterIcon";
import ExportIcon from "@/assets/icons/table/ExportIcon"; // Added Export Icon

const CorporateAccessContainer = ({ activeTab }) => {
  const dispatch = useDispatch();

  // --- Global State from Redux ---
  const { allRows, searchTerm } = useSelector((s) => s.corporateAccess);

  // --- Local State for UI management ---
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setFilterOpen] = useState(false);

  const [modalState, setModalState] = useState({
    type: null, // 'hold' or 'reject'
    isReadOnly: false,
    context: null,
  });

  const onOpenDecision = (row, type) => {
    setModalState({
      type: type === "hold" ? "hold" : "reject",
      isReadOnly: false, // Editable mode
      context: row,
    });
  };

  // --- Data Fetching ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:3001/api/entities");
        if (!response.ok) throw new Error("Failed to fetch data.");
        const data = await response.json();
        dispatch(setCorporateAccessData(data));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [dispatch]);

  // --- Data Derivation and Filtering ---
  const { valid, expired } = useMemo(() => {
    const valid = allRows.filter(
      (r) => r.status === "valid" || r.status === "hold"
    );
    const expired = allRows.filter(
      (r) => r.status === "expired" || r.status === "rejected"
    );
    return { valid, expired };
  }, [allRows]);
  const baseData = useMemo(
    () => (activeTab === "valid" ? valid : expired),
    [activeTab, valid, expired]
  );
  const filteredData = useMemo(() => {
    if (!searchTerm) return baseData;
    const q = searchTerm.toLowerCase();
    return baseData.filter((r) => (r.name || "").toLowerCase().includes(q));
  }, [baseData, searchTerm]);

  // --- Pagination ---
  const rowsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  const currentRows = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // --- Event Handlers ---
  const handleViewReason = (row) => {
    setModalState({
      type: row.status === "hold" ? "hold" : "reject",
      isReadOnly: true,
      context: row,
    });
  };

  const handleConfirmAction = (action, context, reason) => {
    const updatedRow = { ...context, status: action, reason };
    dispatch(updateCorporateAccessRow(updatedRow));
    setModalState({ type: null, isReadOnly: false, context: null });
  };

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (error) return <div className="p-4 text-center text-red-500">{error}</div>;

  return (
    <div className="w-full">
      <div className="flex w-full h-[91px] border border-[#eaecf0] rounded-[20px] bg-white items-center justify-between px-6 mb-4">
        <div>
          <p className="font-inter font-medium text-[18px] text-[#101828]">
            Approved MOU of Corporates
          </p>
          <p className="font-inter text-[14px] text-[#667085]">
            Search and manage corporate access.
          </p>
        </div>
        <div className="flex gap-[16px]">
          <div className="flex items-center border px-3 rounded-md bg-[#f9f9f9]">
            <SearchIcon />
            <input
              type="text"
              placeholder="Search corporates..."
              value={searchTerm}
              onChange={(e) => {
                dispatch(setCorp_Search(e.target.value));
                setCurrentPage(1);
              }}
              className="ml-2 bg-transparent outline-none"
            />
          </div>
          <button
            className="flex items-center gap-2 border px-4 py-2 rounded-md hover:cursor-pointer"
            onClick={() => setFilterOpen(true)}
          >
            <FilterIcon /> Filter
          </button>
          {/* CORRECTED: Added Export button for consistency */}
          <button className="flex items-center gap-2 border px-4 py-2 rounded-md hover:cursor-pointer">
            <ExportIcon /> Export
          </button>
        </div>
      </div>

      {currentRows.length > 0 ? (
        <CorporateAccessTable
          data={currentRows}
          tab={activeTab === "valid" ? "Valid MOU" : "Expire MOU"}
          onOpenDecision={onOpenDecision}
          onViewReason={handleViewReason}
        />
      ) : (
        <NoDataView
          title={`No ${activeTab === "valid" ? "Valid" : "Expired"} MOUs`}
          message="No company were found for this category."
        />
      )}

      {filteredData.length > rowsPerPage && (
        <div className="flex justify-between items-center mt-4 hover:cursor-pointer">
          <button
            onClick={() => currentPage > 1 && setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() =>
              currentPage < totalPages && setCurrentPage((p) => p + 1)
            }
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {modalState.type && (
        <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-black/30 z-50">
          <HoldReasonGlobal
            isOpen={modalState.type === "hold"}
            isReadOnly={modalState.isReadOnly}
            entityName={modalState.context?.name}
            value={modalState.context?.reason}
            onCancel={() =>
              setModalState({ type: null, isReadOnly: false, context: null })
            }
            onConfirm={(reason) =>
              handleConfirmAction("hold", modalState.context, reason)
            }
          />

          <RejectReasonGlobal
            isOpen={modalState.type === "reject"}
            isReadOnly={modalState.isReadOnly}
            entityName={modalState.context?.name}
            value={modalState.context?.reason}
            onCancel={() =>
              setModalState({ type: null, isReadOnly: false, context: null })
            }
            onConfirm={(reason) =>
              handleConfirmAction("reject", modalState.context, reason)
            }
          />
        </div>
      )}

      {isFilterOpen && (
        <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-black/30 z-50">
          <Filter onClose={() => setFilterOpen(false)} />
        </div>
      )}
    </div>
  );
};

export default CorporateAccessContainer;
