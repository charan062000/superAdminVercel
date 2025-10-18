// src/hooks/useServiceEditor.js
import { useCallback, useState } from "react";

export const useServiceEditor = (defaultUnitPrice = 10) => {
  const [open, setOpen] = useState(false);
  const [initialCounts, setInitialCounts] = useState(null);
  const [unitPrice, setUnitPrice] = useState(defaultUnitPrice);
  const [resolver, setResolver] = useState(null); // optional promise resolver

  const show = useCallback(
    (opts = {}) => {
      setInitialCounts(opts.initialCounts || {});
      setUnitPrice(opts.unitPrice ?? defaultUnitPrice);
      setOpen(true);
      // Optional: return a promise for async flows
      return new Promise((resolve) => setResolver(() => resolve));
    },
    [defaultUnitPrice]
  );

  const close = useCallback(() => {
    setOpen(false);
    if (resolver) {
      resolver(null);
      setResolver(null);
    }
  }, [resolver]);

  const handleSave = useCallback(
    (result) => {
      setOpen(false);
      if (resolver) {
        resolver(result);
        setResolver(null);
      }
    },
    [resolver]
  );

  return {
    open,
    initialCounts,
    unitPrice,
    show,
    close,
    handleSave,
  };
};
