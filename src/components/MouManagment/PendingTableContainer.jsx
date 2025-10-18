import React, { useState, useMemo, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setEntities, updateMouEntity } from "../../features/mou/mouSlice";

import TopNav from "../../layouts/navbar/Topnav";
import WhiteBoard from "../../layouts/WhiteBoard";
import PendingTable from "./PendingTable";
import Filter from "../Popups/Filter";
import HoldReasonGlobal from "../Popups/Reason/HoldReason";
import RejectReasonGlobal from "../Popups/Reason/RejectReason";
import SearchIcon from "@/assets/icons/table/SearchIcon";
import FilterIcon from "@/assets/icons/table/FilterIcon";
import ExportIcon from "@/assets/icons/table/ExportIcon";

const PendingTableContainer = () => {
  const dispatch = useDispatch();
  const { allTabs, rowsPerPage } = useSelector((state) => state.mou);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState("Pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setFilterOpen] = useState(false);
  const [filterValues, setFilterValues] = useState({});
  const [modalState, setModalState] = useState({
    type: null,
    isReadOnly: false,
    context: null,
  });

  const filterRef = useRef(null);

  const closeModal = () => {
    setModalState({ type: null, isReadOnly: false, context: null });
  };

  const handleViewReason = (item) => {
    setModalState({
      type: item.holdReason ? "hold" : "reject",
      isReadOnly: true,
      context: item,
    });
  };

  useEffect(() => {
    const fetchAndStoreEntities = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:3001/api/entities");
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        dispatch(setEntities(data));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAndStoreEntities();
  }, [dispatch]);

  // Close filter when clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setFilterOpen(false);
      }
    };
    if (isFilterOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isFilterOpen]);

  const baseData = useMemo(() => allTabs[tab] || [], [allTabs, tab]);

  // ✅ Proper filter logic added here
  const filteredData = useMemo(() => {
    let data = baseData;

    if (searchTerm) {
      data = data.filter((item) =>
        (item.collegeName || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    if (filterValues.contactName) {
      data = data.filter((item) =>
        (item.contactName || "")
          .toLowerCase()
          .includes(filterValues.contactName.toLowerCase())
      );
    }

    if (filterValues.totalPrice) {
      data = data.filter(
        (item) =>
          String(item.totalPrice || "").toLowerCase() ===
          filterValues.totalPrice.toLowerCase()
      );
    }

    if (filterValues.users) {
      data = data.filter(
        (item) =>
          String(item.users || "").toLowerCase() ===
          filterValues.users.toLowerCase()
      );
    }

    if (filterValues.paymentStatus) {
      data = data.filter(
        (item) =>
          (item.paymentStatus || "").toLowerCase() ===
          filterValues.paymentStatus.toLowerCase()
      );
    }

    if (filterValues.collegeCode) {
      data = data.filter((item) =>
        (item.collegeCode || "")
          .toLowerCase()
          .includes(filterValues.collegeCode.toLowerCase())
      );
    }

    return data;
  }, [baseData, searchTerm, filterValues]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  const currentRows = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleSaveEdit = (id, field, value) => {
    dispatch(updateMouEntity({ id, updatedData: { [field]: value } }));
  };

  const handleUpdatePricing = ({ id, servicesCount, pricePerUser }) => {
    dispatch(
      updateMouEntity({
        id,
        updatedData: { services: servicesCount, pricePerUser },
      })
    );
  };

  const handleTogglePayment = (id) => {
    const item = baseData.find((i) => i.id === id);
    if (item) {
      const newStatus =
        item.paymentStatus === "Pending" ? "Received" : "Pending";
      dispatch(
        updateMouEntity({ id, updatedData: { paymentStatus: newStatus } })
      );
    }
  };

  const handleApprove = (id) => {
    console.log("Approving:", id);
  };

  const handleHold = (item) => {
    setModalState({
      type: "hold",
      isReadOnly: false,
      context: item,
    });
  };

  const handleReject = (item) => {
    setModalState({
      type: "reject",
      isReadOnly: false,
      context: item,
    });
  };

  const handleConfirmAction = (action, context, reason) => {
    console.log(
      `${action} confirmed for:`,
      context.collegeName,
      "Reason:",
      reason
    );
    closeModal();
  };

  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  // ✅ New Handlers for Filter
  const handleFilterApply = (values) => {
    setFilterValues(values);
    setFilterOpen(false);
  };

  const handleFilterClear = () => {
    setFilterValues({});
    setFilterOpen(false);
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (error)
    return <div className="p-10 text-center text-red-600">Error: {error}</div>;

  return (
    <div className="w-full">
      <WhiteBoard>
        <TopNav>MOU Management</TopNav>

        {/* Tabs */}
        <div className="flex w-[525px] h-[33px] border-b-[2px] border-[#dcdcdc]">
          {Object.keys(allTabs).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setCurrentPage(1);
              }}
              className={`w-[183px] h-[33px] px-[35px] pb-[12px] text-center font-semibold text-[17px] text-nowrap hover:cursor-pointer ${
                tab === t
                  ? "text-[#5D5FEF] border-b-2 border-[#5d5fef]"
                  : "text-gray-500"
              }`}
            >
              {t} MOU
            </button>
          ))}
        </div>

        {/* Header & Search Bar */}
        <div className="flex w-full h-[91px] border border-[#eaecf0] rounded-[20px] bg-white items-center justify-between px-6">
          <div>
            <p className="font-bold text-lg">
              List of Pending MOU’s and Admin Request
            </p>
            <p className="text-sm text-gray-500">
              Organizations that applied but haven’t been given access yet.
            </p>
          </div>
          <div className="flex gap-[16px]">
            <div className="flex items-center border px-3 rounded-md bg-[#f9f9f9]">
              <SearchIcon />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
          <div className=" flex text-center items-center justify-center p-8">
            <img src="/TableIcons/nodata.png" alt="No Data" />
          </div>
        ) : (
          <PendingTable
            data={currentRows}
            tab={tab}
            onApprove={handleApprove}
            onSaveEdit={handleSaveEdit}
            onTogglePayment={handleTogglePayment}
            onUpdatePricing={handleUpdatePricing}
            onHold={handleHold}
            onReject={handleReject}
            onViewReason={handleViewReason}
          />
        )}

        {/* Pagination */}
        {filteredData.length > 0 && (
          <div className="flex items-center justify-between mt-4 px-4">
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md border ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              Previous
            </button>
            <span className="text-sm font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md border ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </WhiteBoard>

      {/* Hold Reason Modal */}
      <HoldReasonGlobal
        isOpen={modalState.type === "hold"}
        isReadOnly={modalState.isReadOnly}
        entityName={modalState.context?.collegeName}
        value={modalState.context?.holdReason}
        onCancel={closeModal}
        onConfirm={(reason) =>
          handleConfirmAction("Hold", modalState.context, reason)
        }
      />

      {/* Reject Reason Modal */}
      <RejectReasonGlobal
        isOpen={modalState.type === "reject"}
        isReadOnly={modalState.isReadOnly}
        entityName={modalState.context?.collegeName}
        value={modalState.context?.rejectReason}
        onCancel={closeModal}
        onConfirm={(reason) =>
          handleConfirmAction("Reject", modalState.context, reason)
        }
      />

      {/* Filter Modal */}
      {isFilterOpen && (
        <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-black/30 z-50">
          <div ref={filterRef}>
            <Filter
              values={filterValues}
              tabLabel={tab}
              onChange={(e) =>
                setFilterValues((prev) => ({
                  ...prev,
                  [e.target.name]: e.target.value,
                }))
              }
              onApply={handleFilterApply}
              onClear={handleFilterClear}
              onClose={() => setFilterOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PendingTableContainer;
