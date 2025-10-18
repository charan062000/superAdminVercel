import React, { useEffect, useState } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const duration = 3000; // 3 seconds
    const interval = 30;
    let elapsed = 0;

    const progressInterval = setInterval(() => {
      elapsed += interval;
      setProgress(100 - (elapsed / duration) * 100);
    }, interval);

    const timer = setTimeout(() => {
      setVisible(false);
      if (typeof onClose === "function") onClose();
    }, duration);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [onClose]);

  if (!visible) return null;

  const typeStyle =
    type === "success"
      ? "bg-green-600 border-green-700"
      : "bg-red-600 border-red-700";

  return (
    <div
      className={`fixed bottom-5 right-5 z-[9999] flex flex-col items-start min-w-[260px] max-w-[350px] p-4 rounded-lg shadow-xl border text-white ${typeStyle} 
      animate-slide-in`}
    >
      <span className="text-[15px] font-medium leading-snug">{message}</span>
      <div className="h-[3px] w-full mt-2 rounded-full bg-white/30 overflow-hidden">
        <div
          className="h-full bg-white transition-all duration-[30ms] ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default Toast;
