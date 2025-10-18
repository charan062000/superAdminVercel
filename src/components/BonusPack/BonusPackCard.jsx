import React from "react";

// --- Helper Icons (using inline SVG for simplicity) ---
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
  </svg>
);

const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w.org/2000/svg"
  >
    <circle cx="12" cy="12" r="10" fill="#22C55E"></circle>
    <path
      d="M8.5 12.5L11 15L15.5 10"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --- Reusable Bonus Pack Card Component ---
export const BonusPackCard = ({ pack }) => {
  const offer = Math.round(
    ((pack.actualPrice - pack.reducedPrice) / pack.actualPrice) * 100
  );

  return (
    <div
      className={`relative flex flex-col w-full md:w-[450px] items-center h-auto rounded-3xl border p-6 gap-6 ${pack.theme.gradient} ${pack.theme.borderColor}`}
    >
      {pack.theme.tagText && (
        <div
          className={`absolute -top-4 flex items-center justify-center h-8 rounded-full px-4 text-white font-semibold text-sm ${pack.theme.tagBg}`}
        >
          {pack.theme.tagText}
        </div>
      )}
      <div className="flex flex-col w-full h-auto gap-1">
        <h3 className={`font-extrabold text-3xl ${pack.theme.textColor}`}>
          {pack.name}
        </h3>
        <p className="text-sm text-gray-600">{pack.description}</p>
      </div>

      <div className="flex flex-col w-full h-auto gap-1">
        <div className="flex items-center gap-2">
          <span className="line-through text-gray-400 font-bold text-xl">
            ₹{pack.actualPrice}/-
          </span>
          {offer > 0 && (
            <div className="text-center items-center text-xs font-semibold rounded-full px-3 py-1 bg-green-100 text-gray-700">
              {offer}% OFF
            </div>
          )}
        </div>
        <div className="flex items-end gap-4">
          <span className={`font-bold text-5xl ${pack.theme.textColor}`}>
            ₹{pack.reducedPrice}/-
          </span>
          <div className="text-center items-center text-base font-semibold rounded-md px-3 py-1 bg-gray-200 text-gray-800">
            One-time payment
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full h-auto gap-3">
        {pack.services.map(
          (service, i) =>
            service.count > 0 && (
              <div key={i} className="flex gap-3 items-center">
                <CheckIcon />
                <span className="font-medium text-base text-gray-800">
                  {service.count > 1
                    ? `${service.count} ${service.name}`
                    : service.name}
                </span>
              </div>
            )
        )}
      </div>

      <button
        className={`w-full md:w-3/4 h-12 rounded-lg border font-bold text-xl ${pack.theme.borderColor} ${pack.theme.shadow} ${pack.theme.textColor}`}
      >
        Get {pack.name}
      </button>
      <p className="text-xs text-center text-gray-500">
        No monthly fees • Use when needed
      </p>
    </div>
  );
};

// --- Table Component to display pack details ---
export const PacksTable = ({ packs, onEdit }) => (
  <div className="w-full overflow-x-auto bg-white rounded-lg shadow-md">
    <table className="min-w-full text-left text-sm font-light">
      <thead className="border-b font-medium bg-gray-50">
        <tr>
          <th scope="col" className="px-6 py-4">
            Pack Name
          </th>
          <th scope="col" className="px-6 py-4">
            Price
          </th>
          <th scope="col" className="px-6 py-4">
            Services Included
          </th>
          <th scope="col" className="px-6 py-4 text-center">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        {packs.map((pack) => (
          <tr
            key={pack.id}
            className="border-b transition duration-300 ease-in-out hover:bg-gray-100"
          >
            <td className="whitespace-nowrap px-6 py-4 font-medium">
              {pack.name}
            </td>
            <td className="whitespace-nowrap px-6 py-4">
              <span className="font-bold">₹{pack.reducedPrice}</span>{" "}
              <span className="line-through text-gray-500">
                ₹{pack.actualPrice}
              </span>
            </td>
            <td className="whitespace-nowrap px-6 py-4">
              {pack.services.filter((s) => s.count > 0).length} services
            </td>
            <td className="whitespace-nowrap px-6 py-4 text-center">
              <button
                onClick={() => onEdit(pack)}
                className="text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-100"
              >
                <EditIcon />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
