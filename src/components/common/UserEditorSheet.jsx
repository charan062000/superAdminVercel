// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   ensureRow,
//   setRowUsers,
// } from "../../features/rowOverrides/rowOverridesSlice";

// const UsersEditorSheet = ({ open, rowId, onClose, initialUsers }) => {
//   const dispatch = useDispatch();
//   const row = useSelector((s) => s.rowOverrides.rows[rowId]);
//   const [users, setUsers] = useState(initialUsers || 0);

//   useEffect(() => {
//     if (open && rowId) {
//       dispatch(ensureRow({ id: rowId }));
//       setUsers(row?.users ?? initialUsers ?? 0);
//     }
//   }, [open, rowId, row, initialUsers, dispatch]);

//   if (!open) return null;

//   const onSave = () => {
//     dispatch(setRowUsers({ id: rowId, users }));
//     onClose?.();
//   };

//   return (
//     <div className="fixed inset-0 z-50">
//       <div className="absolute inset-0 bg-black/40" onClick={onClose} />
//       <div className="absolute right-0 top-0 h-full w-[480px] max-w-[96vw] bg-white shadow-2xl border-l border-[#EAECF0] flex flex-col">
//         <div className="flex items-center justify-between px-6 h-[64px] border-b border-[#EAECF0]">
//           <div className="font-inter text-[18px] font-semibold text-[#101828]">
//             Edit Users
//           </div>
//           <button
//             className="w-8 h-8 rounded-full text-[#111827]"
//             onClick={onClose}
//           >
//             ✕
//           </button>
//         </div>
//         text
//         <div className="flex-1 overflow-auto p-6">
//           <label className="block text-sm mb-1">No. of Users</label>
//           <input
//             type="number"
//             value={users}
//             min={0}
//             onChange={(e) => setUsers(Math.max(0, Number(e.target.value) || 0))}
//             className="w-full border px-3 py-2 rounded"
//           />
//         </div>
//         <div className="px-6 py-4 border-t border-[#EAECF0] flex justify-end gap-2">
//           <button
//             className="px-4 h-[36px] rounded-md bg-gray-200 text-[#111827]"
//             onClick={onClose}
//           >
//             Cancel
//           </button>
//           <button
//             className="px-4 h-[36px] rounded-md bg-[#5D5FEF] text-white"
//             onClick={onSave}
//           >
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UsersEditorSheet;
