import { createSlice } from "@reduxjs/toolkit";

// This is a helper function to process the raw data from the API
const processEntities = (entities) => {
  const adaptAndFilter = (status) =>
    entities
      .filter(
        (e) =>
          ["college", "corporate"].includes(e.kind) && e.mou?.status === status
      )
      .map(adaptEntityToMouRow);

  return {
    Pending: adaptAndFilter("valid"),
    Hold: adaptAndFilter("hold"),
    Rejected: adaptAndFilter("rejected"),
  };
};

const mouSlice = createSlice({
  name: "mou",
  initialState: {
    allTabs: {
      Pending: [],
      Hold: [],
      Rejected: [],
    },
    rowsPerPage: 10,
  },
  reducers: {
    setEntities: (state, action) => {
      const entities = action.payload;
      state.allTabs = processEntities(entities);
    },
    // NEW reducer to handle updates from inline editing
    updateMouEntity: (state, action) => {
      const { id, updatedData } = action.payload;
      for (const tab in state.allTabs) {
        const index = state.allTabs[tab].findIndex((item) => item.id === id);
        if (index !== -1) {
          // Update the specific item
          state.allTabs[tab][index] = {
            ...state.allTabs[tab][index],
            ...updatedData,
          };

          // Recalculate total price
          const item = state.allTabs[tab][index];
          item.totalPrice = (item.users || 0) * (item.pricePerUser || 0);
          break;
        }
      }
    },
  },
});

// Adapter function to map API data to the format your table needs
function adaptEntityToMouRow(e) {
  const base = e.subscription?.base || {};
  const contact = e.contact || {};
  const users = Number(base.noOfUsers ?? 0);
  const pricePerUser = Number(base.pricePerUser ?? 0);

  return {
    id: e.id,
    collegeName: e.name || "",
    collegeType: e.kind === "college" ? "College" : "Corporate",
    collegeCode: e.code || "",
    address: e.address || "-",
    contactName: contact.name || "-",
    designation: contact.designation || "-",
    phone: contact.phone || "-",
    email: contact.email || "-",
    mouDocument: e.mou?.document || "-",
    startDate: e.mou?.startDate || "-",
    endDate: e.mou?.endDate || "-",
    users,
    services: Number(base.servicesCount ?? 0),
    pricePerUser,
    totalPrice: users * pricePerUser,
    paymentStatus: base?.paymentStatus || "Pending",
    holdReason: e.mou?.status === "hold" ? e.mou?.reason || "" : "",
    rejectReason: e.mou?.status === "rejected" ? e.mou?.reason || "" : "",
  };
}

export const { setEntities, updateMouEntity } = mouSlice.actions;
export default mouSlice.reducer;
