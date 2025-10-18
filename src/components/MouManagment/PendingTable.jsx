
import React, { useState } from "react";
import DefaultServicesSidePopup from "../common/DefaultServiceSidePopup";

const PendingTable = ({
  data,
  tab,
  onHold,
  onReject,
  onApprove,
  onSaveEdit,
  onTogglePayment,
  onUpdatePricing,
  onViewReason,
}) => {
  const [editing, setEditing] = useState({});
  const [serviceEditor, setServiceEditor] = useState({
    open: false,
    rowIndex: null,
  });

  const handleToggleEdit = (id, field, currentValue) => {
    const isCurrentlyEditing = editing[id]?.field === field;
    if (isCurrentlyEditing) {
      onSaveEdit(id, field, editing[id].value);
      setEditing({});
    } else {
      setEditing({ [id]: { field, value: currentValue } });
    }
  };

  const handleEditValueChange = (id, newValue) => {
    setEditing((prev) => ({ ...prev, [id]: { ...prev[id], value: newValue } }));
  };

  const openServiceEdit = (index) =>
    setServiceEditor({ open: true, rowIndex: index });
  const closeServiceEdit = () =>
    setServiceEditor({ open: false, rowIndex: null });

  const handlePopupSave = ({ counts, pricePerUser }) => {
    const { rowIndex } = serviceEditor;
    if (rowIndex === null) return;
    const row = data[rowIndex];
    if (!row) return;

    const servicesCount = Object.values(counts).reduce(
      (sum, n) => sum + Number(n || 0),
      0
    );
    onUpdatePricing({ id: row.id, servicesCount, pricePerUser });
    closeServiceEdit();
  };

  return (
    <div className="overflow-x-auto max-h-[484px] h-auto rounded-lg border border-gray-200 shadow-md">
      <table className="min-w-full text-center text-sm font-light text-gray-700">
        <thead className="bg-[#FCFCFD] font-inter font-medium h-[44px] border-b-[#EAECF0] border-b-[1px] text-[#667085]">
          {/* Table head content... */}
          <tr className="whitespace-nowrap">
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              College Name
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[121px] h-[44px] py-[12px] px-[24px] gap-[12px] ">
              Type
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[169px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Code/Industry Type
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Address
            </th>
            <th
              className="font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[586px] h-[18px] py-[12px] px-[24px] gap-[12px]"
              colSpan="4"
            >
              <div className="px-[24px] gap-[12px] border-b border-[#EAECF0]">
                Contact person
              </div>
              <table>
                <tbody>
                  <tr>
                    <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[138px] h-[26px] py-[4px] px-[24px] gap-[12px]">
                      Name
                    </th>
                    <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[133px] h-[26px] py-[4px] px-[24px] gap-[12px]">
                      Designation
                    </th>
                    <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[138px] h-[26px] py-[4px] px-[24px] gap-[12px]">
                      Phone
                    </th>
                    <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[198px] h-[26px] py-[4px] px-[24px] gap-[12px]">
                      Email
                    </th>
                  </tr>
                </tbody>
              </table>
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              MOU Document
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Start Date
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              End Date
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              No. of Users
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Default Services
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Price per user
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Total Price
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Payment Recipet
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Payment Status
            </th>
            <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
              Reason
            </th>
            {tab !== "Rejected" && (
              <th className="items-center font-inter font-medium text-[12px] leading-[18px] tracking-[0%] w-[228px] h-[44px] py-[12px] px-[24px] gap-[12px]">
                Request Action
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.id ?? index}
              className="border-b-[#EAECF0] border-b bg-white hover:bg-gray-50 transition-all font-inter"
            >
              <td className="w-fill[228px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-medium text-[14px] leading-[20px] tracking-[0%] text-[#101828] ">
                {item.collegeName}
              </td>
              <td className="w-[121px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {item.collegeType}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {item.collegeCode}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {item.address}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap text-center font-inter font-normal text-[14px] text-[#667085]">
                {item.contactName}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap text-center font-inter font-normal text-[14px] text-[#667085]">
                {item.designation}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085] ">
                {item.phone}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {item.email}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap cursor-pointer font-inter font-normal text-[14px] text-[#667085]">
                {item.mouDocument}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {editing[item.id]?.field === "startDate" ? (
                  <>
                    <input
                      type="date"
                      value={editing[item.id].value}
                      onChange={(e) =>
                        handleEditValueChange(item.id, e.target.value)
                      }
                      className="border px-2 rounded"
                    />
                    <button
                      onClick={() => handleToggleEdit(item.id, "startDate")}
                      className="ml-2 w-[63px] h-[20px] cursor-pointer rounded-[16px] bg-green-200 text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    {item.startDate}
                    <button
                      onClick={() =>
                        handleToggleEdit(item.id, "startDate", item.startDate)
                      }
                      className="ml-2 w-[63px] h-[20px] cursor-pointer  rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Edit
                    </button>
                  </>
                )}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {editing[item.id]?.field === "endDate" ? (
                  <>
                    <input
                      type="date"
                      value={editing[item.id].value}
                      onChange={(e) =>
                        handleEditValueChange(item.id, e.target.value)
                      }
                      className="border px-2 rounded"
                    />
                    <button
                      onClick={() => handleToggleEdit(item.id, "endDate")}
                      className="ml-2 w-[63px] h-[20px] cursor-pointer  rounded-[16px] bg-green-200 text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    {item.endDate}
                    <button
                      onClick={() =>
                        handleToggleEdit(item.id, "endDate", item.endDate)
                      }
                      className="ml-2 w-[63px] h-[20px] cursor-pointer  rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Edit
                    </button>
                  </>
                )}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {editing[item.id]?.field === "users" ? (
                  <>
                    <input
                      type="number"
                      value={editing[item.id].value}
                      onChange={(e) =>
                        handleEditValueChange(item.id, e.target.value)
                      }
                      size={5}
                      className="border px-2 rounded w-20"
                    />
                    <button
                      onClick={() => handleToggleEdit(item.id, "users")}
                      className="ml-2 w-[63px] cursor-pointer  h-[20px] rounded-[16px] bg-green-200 text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer hover:cursor-pointer"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    {item.users}
                    <button
                      onClick={() =>
                        handleToggleEdit(item.id, "users", item.users)
                      }
                      className="ml-2 w-[63px] cursor-pointer  h-[20px] rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Edit
                    </button>
                  </>
                )}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap text-sm font-inter font-normal text-[14px] text-[#667085]">
                <div className="flex items-center gap-[10px]">
                  <span>{item.services}</span>
                  <button
                    onClick={() => openServiceEdit(index)}
                    className="w-[63px] h-[20px] cursor-pointer rounded-[16px] px-4 bg-[#f2f4f7] text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                  >
                    edit
                  </button>
                </div>
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                {editing[item.id]?.field === "pricePerUser" ? (
                  <>
                    <input
                      type="number"
                      value={editing[item.id].value}
                      onChange={(e) =>
                        handleEditValueChange(item.id, e.target.value)
                      }
                      className="border px-2 rounded w-20"
                    />
                    <button
                      onClick={() => handleToggleEdit(item.id, "pricePerUser")}
                      className="ml-2 w-[63px] h-[20px] cursor-pointer rounded-[16px] bg-green-200 text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-2">
                    {item.pricePerUser}
                    <button
                      onClick={() =>
                        handleToggleEdit(
                          item.id,
                          "pricePerUser",
                          item.pricePerUser
                        )
                      }
                      className="w-auto px-4 h-[20px] rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] leading-[18px] font-medium hover:cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                )}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap text-sm font-inter font-normal text-[14px] text-[#667085]">
                ₹ {item.totalPrice}
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap text-sm font-inter font-normal text-[14px] text-[#667085]">
                Payment Recipet
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap font-inter font-normal text-[14px] text-[#667085]">
                <button
                  onClick={() => onTogglePayment(item.id)}
                  title={`Click to mark as ${
                    item.paymentStatus === "Pending" ? "Received" : "Pending"
                  }`}
                  className={`flex items-center w-auto h-[22px] rounded-[16px] py-[2px] px-[8px] gap-[6px] hover:cursor-pointer ${
                    item.paymentStatus === "Pending"
                      ? "bg-[#FFEDEE]"
                      : "bg-[#ECFDF3]"
                  }`}
                >
                  <span
                    className={`w-[6px] h-[6px] rounded-full ${
                      item.paymentStatus === "Pending"
                        ? "bg-[#FF5E67]"
                        : "bg-[#14BA6D]"
                    }`}
                  ></span>
                  <span className="font-inter font-medium text-[12px] leading-[18px] text-center text-[#364254] hover:cursor-pointer">
                    {item.paymentStatus.toLowerCase()}
                  </span>
                </button>
              </td>
              <td className="w-[152px] h-[44px] px-[24px] py-[12px] whitespace-nowrap text-[#667085]">
                {item.holdReason || item.rejectReason ? (
                  <button
                    onClick={() => onViewReason?.(item)}
                    className="min-w-[120px] h-[28px] bg-[#f2f4f7] rounded-full px-3 text-[#364254] text-[12px] hover:cursor-pointer"
                  >
                    View Reason
                  </button>
                ) : (
                  "—"
                )}
              </td>

              {tab !== "Rejected" && (
                <td className="w-[388px] h-[44px] px-[24px] py-[11px] whitespace-nowrap ">
                  <div className="flex gap-2">
                    {tab === "Hold" ? (
                      <>
                        <button
                          onClick={() => onApprove(item.id)}
                          className="w-[100px] h-[20px] cursor-pointer rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] hover:cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => onReject(item)}
                          className="w-[100px] cursor-pointer h-[20px] rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] hover:cursor-pointer"
                        >
                          Reject
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => onApprove(item.id)}
                          className="w-[100px] h-[20px] cursor-pointer rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] hover:cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => onHold(item)}
                          className="w-[100px] cursor-pointer h-[20px] rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] hover:cursor-pointer"
                        >
                          Hold
                        </button>
                        <button
                          onClick={() => onReject(item)}
                          className="w-[100px] cursor-pointer h-[20px] rounded-[16px] bg-[#f2f4f7] text-[12px] text-[#364254] hover:cursor-pointer"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <DefaultServicesSidePopup
        open={serviceEditor.open}
        onClose={closeServiceEdit}
        users={
          serviceEditor.rowIndex !== null
            ? Number(data[serviceEditor.rowIndex]?.users || 0)
            : 0
        }
        onSave={handlePopupSave}
      />
    </div>
  );
};

export default PendingTable;
