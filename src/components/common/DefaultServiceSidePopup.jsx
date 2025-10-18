import React , { useState } from "react";
import RightSidebarPopup from "./RightSidebarPopup";
import Toast from "./Toast"; // Import the new Toast component

const DefaultServicesSidePopup = ({ open, onClose }) => {
  // Add state to manage the toast notification
  const [toast, setToast] = useState(null);

  // Function to show the toast
  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };
  
  

  // Function to close the toast and clear its state
  const handleToastClose = () => {
    setToast(null);
  };

  const handleSaveChanges = () => {
    onClose(); // first close popup
    setTimeout(() => {
      showToast("Changes saved successfully!"); // then show toast after popup is closed
    }, 300); // small delay so toast appears after unmount
  };

  return (
    <>
      {open && (<div className="fixed inset-0 z-50 flex duration-300">
        {/* Left side overlay - clicking this closes the panel */}
        <div
          onClick={onClose}
          className="relative w-full bg-black/30 backdrop-blur-sm cursor-pointer"
        >
          <button
            onClick={onClose}
            title="Close"
            className="absolute top-1/2 right-5 z-40 group flex justify-center items-center w-11 h-11 transition-all duration-500 rounded-[10px] bg-[#ffffff50] hover:scale-90 hover:cursor-pointer"
          >
            <svg
              width="27"
              height="27"
              viewBox="0 0 27 27"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.525 16.5875L10.6125 13.5L7.525 10.4125C7.40159 10.2979 7.31138 10.1522 7.26386 9.99062C7.21634 9.82906 7.21328 9.65767 7.255 9.49452C7.29671 9.33136 7.38166 9.18248 7.5009 9.06356C7.62013 8.94463 7.76923 8.86007 7.9325 8.81878C8.09547 8.777 8.26668 8.77992 8.42814 8.82721C8.58959 8.8745 8.73532 8.96443 8.85 9.08753L12.6 12.8375C12.7756 13.0133 12.8742 13.2516 12.8742 13.5C12.8742 13.7485 12.7756 13.9867 12.6 14.1625L8.85 17.9125C8.67217 18.078 8.4371 18.1682 8.19421 18.164C7.95131 18.1598 7.7195 18.0616 7.5475 17.89C7.37594 17.718 7.27775 17.4862 7.27355 17.2433C7.26936 17.0004 7.35949 16.7654 7.525 16.5875Z"
                fill="white"
              />
              <path
                d="M3.1875 1H23.8125C25.02 1 26 1.98 26 3.1875V23.8125C26 24.3927 25.7695 24.9491 25.3593 25.3593C24.9491 25.7695 24.3927 26 23.8125 26H3.1875C2.60734 26 2.05094 25.7695 1.6407 25.3593C1.23047 24.9491 1 24.3927 1 23.8125V3.1875C1 1.98 1.98 1 3.1875 1ZM2.875 3.1875V23.8125C2.875 23.985 3.015 24.125 3.1875 24.125H17.25V2.875H3.1875C3.10462 2.875 3.02513 2.90792 2.96653 2.96653C2.90792 3.02513 2.875 3.10462 2.875 3.1875ZM19.125 24.125H23.8125C23.8954 24.125 23.9749 24.0921 24.0335 24.0335C24.0921 23.9749 24.125 23.8954 24.125 23.8125V3.1875C24.125 3.10462 24.0921 3.02513 24.0335 2.96653C23.9749 2.90792 23.8954 2.875 23.8125 2.875H19.125V24.125Z"
                fill="white"
              />
              <path
                d="M7.525 16.5875L10.6125 13.5L7.525 10.4125C7.40159 10.2979 7.31138 10.1522 7.26386 9.99062C7.21634 9.82906 7.21328 9.65767 7.255 9.49452C7.29671 9.33136 7.38166 9.18248 7.5009 9.06356C7.62013 8.94463 7.76923 8.86007 7.9325 8.81878C8.09547 8.777 8.26668 8.77992 8.42814 8.82721C8.58959 8.8745 8.73532 8.96443 8.85 9.08753L12.6 12.8375C12.7756 13.0133 12.8742 13.2516 12.8742 13.5C12.8742 13.7485 12.7756 13.9867 12.6 14.1625L8.85 17.9125C8.67217 18.078 8.4371 18.1682 8.19421 18.164C7.95131 18.1598 7.7195 18.0616 7.5475 17.89C7.37594 17.718 7.27775 17.4862 7.27355 17.2433C7.26936 17.0004 7.35949 16.7654 7.525 16.5875Z"
                stroke="white"
                strokeWidth="1.2"
              />
              <path
                d="M3.1875 1H23.8125C25.02 1 26 1.98 26 3.1875V23.8125C26 24.3927 25.7695 24.9491 25.3593 25.3593C24.9491 25.7695 24.3927 26 23.8125 26H3.1875C2.60734 26 2.05094 25.7695 1.6407 25.3593C1.23047 24.9491 1 24.3927 1 23.8125V3.1875C1 1.98 1.98 1 3.1875 1ZM2.875 3.1875V23.8125C2.875 23.985 3.015 24.125 3.1875 24.125H17.25V2.875H3.1875C3.10462 2.875 3.02513 2.90792 2.96653 2.96653C2.90792 3.02513 2.875 3.10462 2.875 3.1875ZM19.125 24.125H23.8125C23.8954 24.125 23.9749 24.0921 24.0335 24.0335C24.0921 23.9749 24.125 23.8954 24.125 23.8125V3.1875C24.125 3.10462 24.0921 3.02513 24.0335 2.96653C23.9749 2.90792 23.8954 2.875 23.8125 2.875H19.125V24.125Z"
                stroke="white"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>
        {/* Right white panel with editor inside */}
        <div className="w-full h-full bg-white dark:bg-[#202121]">
          <RightSidebarPopup onSave={handleSaveChanges} />
        </div>
      </div>
      )}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={handleToastClose}
        />
      )}
    </>
  );
};

export default DefaultServicesSidePopup;
