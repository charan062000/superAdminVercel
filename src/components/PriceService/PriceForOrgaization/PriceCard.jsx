import React, { useState } from "react";
// Make sure to import the popup component
import DefaultServicesSidePopup from "../../common/DefaultServiceSidePopup";

// Initial data is now defined outside the component
const initialPriceDetails = [
  {
    id: "colleges",
    Organization: "Colleges/Universities",
    Services: 8,
    Price: 99,
    bg: "#F3E8FF",
    border: "#D5AFFF",
    icon: (
      <img
        src="/Svg/school.svg"
        className="w-[120px] top-[-80px] left-[180px] absolute h-[120px]"
        alt="College Icon"
      />
    ),
  },
  {
    id: "corporate",
    Organization: "Corporate",
    Services: 8,
    Price: 99,
    bg: "#DCFCE7",
    border: "#5EFF95",
    icon: (
      <img
        src="/Svg/corporate.svg"
        className="w-[150px] h-[101.56px] top-[-65px] left-[170px] absolute"
        alt="Corporate Icon"
      />
    ),
  },
  {
    id: "state",
    Organization: "State",
    Services: 8,
    Price: 99,
    bg: "#FFF4DE",
    border: "#FFCD69",
    icon: (
      <img
        src="/Svg/state.svg"
        className="w-[169.76px] h-[169.76px] top-[-140px] left-[140px] absolute"
        alt="State Icon"
      />
    ),
  },
];

const PriceCard = () => {
  // 1. Convert the static data to component state
  const [priceDetails, setPriceDetails] = useState(initialPriceDetails);

  // 2. Add state to manage which card's service editor is open
  const [serviceEditor, setServiceEditor] = useState({
    open: false,
    cardIndex: null,
  });

  // --- Handler functions for the popup ---

  // Opens the popup for the selected card
  const openServiceEdit = (index) => {
    setServiceEditor({ open: true, cardIndex: index });
  };

  // Closes the popup
  const closeServiceEdit = () => {
    setServiceEditor({ open: false, cardIndex: null });
  };

  // Saves the data from the popup and updates the state
  const handlePopupSave = ({ counts }) => {
    const { cardIndex } = serviceEditor;
    if (cardIndex === null) return; // Exit if no card is being edited

    // Calculate the total number of services from the popup's 'counts' object
    const totalServices = Object.values(counts).reduce(
      (sum, count) => sum + Number(count || 0),
      0
    );

    // Create a new array with the updated service count for the specific card
    const updatedPriceDetails = priceDetails.map((card, index) => {
      if (index === cardIndex) {
        return { ...card, Services: totalServices };
      }
      return card;
    });

    // Update the state and close the popup
    setPriceDetails(updatedPriceDetails);
    closeServiceEdit();
  };

  return (
    <>
      <div className="flex w-[1105px] h-[161px] gap-[40px] text-nowrap">
        {priceDetails.map((detail, index) => (
          <div
            key={detail.id} // Use a unique id for the key
            className="flex relative flex-col w-[341.67px] h-[160px] rounded-[20px] py-[20px] px-[39px] gap-[15px] overflow-hidden"
            style={{ backgroundColor: detail.bg }}
          >
            <div className="w-[263.67px] h-[32px] font-monorope font-extrabold text-[20px] leading-[32px] tracking-[0px] text-[#151D48]">
              {detail.Organization}
            </div>
            <div className="flex flex-col w-[263.67px] h-[73px] gap-[5px]">
              {/* 3. Updated Services display with Edit button */}
              <div
                className="flex items-center justify-between w-[150px] h-[34px] rounded-[8px] border-[1px] px-3 bg-white"
                style={{ borderColor: detail.border }}
              >
                <span className="font-inter font-semibold text-[16px] text-[#425166]">
                  Services: {detail.Services}
                </span>
                <button
                  onClick={() => openServiceEdit(index)} // Call handler on click
                  className="w-auto h-[20px] rounded-[16px] px-3 bg-[#f2f4f7] text-[12px] text-[#364254] font-medium hover:cursor-pointer"
                >
                  Edit
                </button>
              </div>

              <div
                className="flex w-[117px] h-[34px] rounded-[8px] border-[1px] items-center justify-center bg-white"
                style={{ borderColor: detail.border }}
              >
                <span className="w-[87px] h-[24px] font-inter font-semibold text-[16px] leading-[24px] tracking-[0px] text-[#425166]">
                  Price:₹{detail.Price}/-
                </span>
              </div>
              <div className="rotate-[-7deg]">{detail.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Render the popup component */}
      <DefaultServicesSidePopup
        open={serviceEditor.open}
        onClose={closeServiceEdit}
        onSave={handlePopupSave}
        // The popup might require a 'users' prop. Since it's not relevant here, we can pass 0.
        // You might need to adjust the popup component if this causes issues.
        users={0}
      />
    </>
  );
};

export default PriceCard;
