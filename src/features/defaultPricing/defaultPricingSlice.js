import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  packagePrice: 199,
  services: {
    AIResume: { quantity: 2, pricePerUnit: 9, minQuantity: 2, minPrice: 9 },
    AICoverLetter: {
      quantity: 2,
      pricePerUnit: 9,
      minQuantity: 2,
      minPrice: 9,
    },
    AIResumeOptimization: {
      quantity: 1,
      pricePerUnit: 19,
      minQuantity: 1,
      minPrice: 19,
    },
    AISpecifiedJobResume: {
      quantity: 1,
      pricePerUnit: 19,
      minQuantity: 1,
      minPrice: 19,
    },
    LinkedInOptimization: {
      quantity: 1,
      pricePerUnit: 49,
      minQuantity: 1,
      minPrice: 49,
    },
    ATSChecker: { quantity: 1, pricePerUnit: 9, minQuantity: 1, minPrice: 9 },
    CareerGuide: {
      quantity: 1,
      pricePerUnit: 199,
      minQuantity: 1,
      minPrice: 199,
    },
  },
};

const defaultPricingSlice = createSlice({
  name: "defaultPricing",
  initialState,
  reducers: {
    updateServiceQuantity: (state, action) => {
      const { serviceName, quantity } = action.payload;
      if (state.services[serviceName]) {
        state.services[serviceName].quantity = quantity;
      }
    },
    updateServicePrice: (state, action) => {
      const { serviceName, price } = action.payload;
      if (state.services[serviceName]) {
        state.services[serviceName].pricePerUnit = price;
      }
    },
    updatePackagePrice: (state, action) => {
      state.packagePrice = action.payload;
    },
    resetPricing: () => {
      return initialState;
    },
    savePricingState: (state) => {
      // No local storage — just a placeholder reducer if needed later
      return state;
    },
  },
});

export const {
  updateServiceQuantity,
  updateServicePrice,
  updatePackagePrice,
  resetPricing,
  savePricingState,
} = defaultPricingSlice.actions;

export default defaultPricingSlice.reducer;
