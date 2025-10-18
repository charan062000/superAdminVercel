// csvSlice.js
import { createSlice } from "@reduxjs/toolkit";

// This helper function adapts a single item from your backend data to the format the table needs
function adaptEntityToCsvRow(e) {
  const base = e.subscription?.base || {};
  const exts = e.subscription?.extensions || [];
  const ext1 = exts[0] || null;
  const ext2 = exts[1] || null;

  const mapExt = (x) =>
    x
      ? {
          ...x, // Keep all existing extension fields
          paymentStatus: x.paymentStatus || "Pending",
        }
      : {
          paymentStatus: "-",
        };

  const status = e.mou?.status || "valid";
  const reason = e.mou?.reason || "";

  return {
    id: e.id,
    name: e.name || "-",
    type: e.kind === "college" ? "College" : "Corporate",
    codeIndustry: e.code || "-",
    contactName: e.contact?.name || "-",
    defaultCsv: {
      uploadedCsv: e.mou?.document || "-",
      userUploaded: base.noOfUsers ?? 0,
    },
    extendedCsv1: mapExt(ext1),
    extendedCsv2: mapExt(ext2),
    held: status === "hold",
    holdReason: status === "hold" ? reason : "",
    reason: status === "rejected" ? reason : "",
  };
}

// This helper processes the entire list from your backend
const processCsvData = (entities = []) => {
  const mappedData = entities
    .filter((e) => ["college", "corporate"].includes(e.kind))
    .map(adaptEntityToCsvRow);

  return {
    "All CSV": mappedData,
    "Hold CSV": mappedData.filter((d) => d.held),
    "Rejected CSV": mappedData.filter((d) => !d.held && d.reason),
  };
};

const csvSlice = createSlice({
  name: "csv",
  initialState: {
    allTabs: {
      "All CSV": [],
      "Hold CSV": [],
      "Rejected CSV": [],
    },
    // UI state can still be managed here
    tab: "All CSV",
    currentPage: 1,
    rowsPerPage: 10,
    searchTerm: "",
  },
  reducers: {
    // This is now the ONLY reducer that handles data.
    // It takes the data fetched from your backend and sets the state.
    setCsvData: (state, action) => {
      const entities = action.payload;
      state.allTabs = processCsvData(entities);
    },

    // Other reducers only manage simple UI state
    setCsvTab: (state, action) => {
      state.tab = action.payload;
      state.currentPage = 1;
    },
    setCsvSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setCsvCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
});

export const { setCsvData, setCsvTab, setCsvSearchTerm, setCsvCurrentPage } =
  csvSlice.actions;

export default csvSlice.reducer;
