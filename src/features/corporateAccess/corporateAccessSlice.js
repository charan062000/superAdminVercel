import { createSlice } from "@reduxjs/toolkit";

// Helper to adapt a single backend entity into the format needed by the table.
function adaptEntityToCorporateRow(e) {
  if (e.kind !== "corporate") return null;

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
    reason: x.reason || "",
    status: x.status || "valid",
    ...x,
  }));

  const row = {
    id: e.id,
    name: e.name || "-",
    corporateCode: e.code || "-",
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
    reason: e.mou?.reason || "",
    totalPrice: (def.noOfUsers || 0) * (def.pricePerUser || 0),
  };
  return row;
}

const corporateAccessSlice = createSlice({
  name: "corporateAccess",
  initialState: {
    allRows: [], // Single list of all data from the backend.
    tab: "Valid MOU",
    searchTerm: "",
  },
  reducers: {
    // Main reducer to load data from an API call.
    setCorporateAccessData: (state, action) => {
      const entities = action.payload || [];
      state.allRows = entities.map(adaptEntityToCorporateRow).filter(Boolean);
    },

    // Simple reducers for UI state
    setCorp_Tab: (state, action) => {
      state.tab = action.payload;
    },
    setCorp_Search: (state, action) => {
      state.searchTerm = action.payload || "";
    },

    // Generic reducer to update a row after a local action.
    updateCorporateAccessRow: (state, action) => {
      const updatedRow = action.payload;
      const index = state.allRows.findIndex((r) => r.id === updatedRow.id);
      if (index !== -1) {
        state.allRows[index] = updatedRow;
      }
    },
  },
});

export const {
  setCorporateAccessData,
  setCorp_Tab,
  setCorp_Search,
  updateCorporateAccessRow,
} = corporateAccessSlice.actions;

export default corporateAccessSlice.reducer;
