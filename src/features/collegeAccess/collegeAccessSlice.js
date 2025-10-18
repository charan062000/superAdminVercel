import { createSlice } from "@reduxjs/toolkit";

// Helper to adapt a single backend entity to the format needed by the table.
function adaptEntityToCollegeRow(e) {
  if (e.kind !== "college") return null;

  const base = e.subscription?.base || {};
  const contact = e.contact || {};
  const exts = e.subscription?.extensions || [];

  const def = {
    noOfUsers: base.noOfUsers ?? 0,
    services: base.servicesCount ?? 0,
    pricePerUser: base.pricePerUser ?? 0,
  };

  const extended = exts.map((x, idx) => ({
    key: x.key || `ext${idx + 1}`,
    ...x,
  }));

  const row = {
    id: e.id,
    name: e.name || "-",
    collegeCode: e.code || "-",
    contact: {
      name: contact.name || "-",
      designation: contact.designation || "-",
      phone: contact.phone || "-",
      email: contact.email || "-",
    },
    mouDocument: e.mou?.document || "-",
    startDate: e.mou?.startDate || "-",
    endDate: e.mou?.endDate || "-",
    default: def,
    extended,
    status: e.mou?.status || "valid",
    reason: e.mou?.reason || "", // Include reason for hold/reject
    totalPrice: (def.noOfUsers || 0) * (def.pricePerUser || 0),
  };
  return row;
}

const collegeAccessSlice = createSlice({
  name: "collegeAccess",
  initialState: {
    allRows: [], // Single source of truth for all data from the backend.
    tab: "Valid MOU",
    searchTerm: "",
  },
  reducers: {
    // Main reducer to load data from an API call.
    setCollegeAccessData: (state, action) => {
      const entities = action.payload || [];
      state.allRows = entities.map(adaptEntityToCollegeRow).filter(Boolean);
    },

    // Simple reducers for UI state
    setCA_Tab: (state, action) => {
      state.tab = action.payload;
    },
    setCA_Search: (state, action) => {
      state.searchTerm = action.payload || "";
    },

    // Generic reducer to update a row after an action (e.g., hold, approve).
    // In a real app, you'd re-fetch data, but this provides instant UI feedback.
    updateCollegeAccessRow: (state, action) => {
      const updatedRow = action.payload;
      const index = state.allRows.findIndex((r) => r.id === updatedRow.id);
      if (index !== -1) {
        state.allRows[index] = updatedRow;
      }
    },
  },
});

export const {
  setCollegeAccessData,
  setCA_Tab,
  setCA_Search,
  updateCollegeAccessRow,
} = collegeAccessSlice.actions;

export default collegeAccessSlice.reducer;
