// HoldReason.jsx
import React, { useState, useEffect } from "react";
import CloseIcon from "@/assets/icons/table/CloseIcon";

const HoldReasonGlobal = ({
  isOpen,
  title,
  entityName,
  value, // The initial reason text from the table row
  onCancel,
  onConfirm,
  isReadOnly = false, // New prop to control view/edit mode
}) => {
  const [reason, setReason] = useState(value || "");

  // When the modal opens or the initial value changes, update the internal state
  useEffect(() => {
    if (isOpen) {
      setReason(value || "");
    }
  }, [isOpen, value]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-white/30 z-50">
      <div className="flex flex-col w-[649px] h-auto rounded-[20px] border p-[20px] gap-[15px] bg-white border-[#eeeeee] relative">
        <div className="flex justify-between items-center w-[609px] h-[186.57px]">
          <img src="/TableIcons/HoldPng.png" alt="Hold" />
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 hover:cursor-pointer"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="flex flex-col w-full gap-[15px]">
          <div className="text-[18px] font-semibold text-[#170f49]">
            {title} <span className="text-[#888888]">({entityName})</span>
          </div>
          <div className="w-full rounded-[25px] border border-[#dcdcdc] bg-white p-4">
            <textarea
              className="font-inter font-medium text-[16px] text-[#101010] w-full h-[120px] resize-none outline-none disabled:bg-gray-100"
              placeholder={
                isReadOnly ? "No reason provided." : "Enter reason for hold..."
              }
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              readOnly={isReadOnly} // Makes the textarea non-editable
            />
          </div>
          <div className="flex justify-end gap-4 mt-4">
            {isReadOnly ? (
              <button
                onClick={onCancel}
                className="bg-[#5d5fef] text-white px-4 py-2 rounded-[10px] font-medium hover:cursor-pointer"
              >
                Close
              </button>
            ) : (
              <>
                <button
                  onClick={onCancel}
                  className="bg-gray-200 px-4 py-2 rounded-[10px] text-[#333] font-medium hover:cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => onConfirm(reason)}
                  className="bg-[#5d5fef] text-white px-4 py-2 rounded-[10px] font-medium hover:cursor-pointer"
                >
                  Save
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoldReasonGlobal;
