import React, { useState } from "react";
import { BonusPackCard } from "./BonusPackCard";
import PackFormModal from "./PackFormModel";
// --- Helper Icons (using inline SVG for simplicity) ---
const PlusIcon = () => (
  <svg
    xmlns="http://www.w.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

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
    xmlns="http://www.w3.org/2000/svg"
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

// --- Initial Dummy Data ---
const initialPacksData = [
  {
    id: 1,
    name: "Career Pro Pack",
    description:
      "Essential tools and services for job seekers looking to stand out.",
    actualPrice: 163,
    reducedPrice: 119,
    theme: {
      gradient: "from-[#ffffff] to-[#4C95FB]/10",
      textColor: "text-[#336EE7]",
      shadow: "shadow-[1.8px_3.6px_0px_0px_#0439A6]",
      borderColor: "border-[#6ba9ff]",
      tagBg: "",
      tagText: "",
    },
    services: [
      { name: "AI Resumes", count: 2 },
      { name: "Cover Letters", count: 2 },
      { name: "AI Optimization", count: 1 },
      { name: "AI Job Specific Resume", count: 1 },
      { name: "LinkedIn Optimization", count: 1 },
      { name: "Career Guide", count: 0 },
    ],
  },
  {
    id: 2,
    name: "Ultimate Job Seeker",
    description:
      "Complete career transformation with premium services and ongoing support.",
    actualPrice: 362,
    reducedPrice: 199,
    theme: {
      gradient: "bg-[#c697ec]/10",
      textColor:
        "text-transparent bg-clip-text bg-gradient-to-t from-[#7713C5] via-[#AB2FFF] to-[#C697EC]",
      shadow: "shadow-[1.8px_3.6px_0px_0px_#5F00A0]",
      borderColor: "border-[#AB2FFF]",
      tagBg: "bg-gradient-to-t from-[#7713C5] via-[#AB2FFF] to-[#C697EC]",
      tagText: "Most Popular",
    },
    services: [
      { name: "AI Resumes", count: 5 },
      { name: "Cover Letters", count: 5 },
      { name: "AI Optimization", count: 3 },
      { name: "AI Job Specific Resume", count: 3 },
      { name: "LinkedIn Optimization", count: 2 },
      { name: "Career Guide", count: 1 },
    ],
  },
];

// --- Table Component to display pack details ---
const PacksTable = ({ packs, onEdit }) => (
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

// --- Main BonusPack Component ---
const BonusPackContainer = () => {
  const [packs, setPacks] = useState(initialPacksData);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [packToEdit, setPackToEdit] = useState(null);

  const handleAddPackClick = () => {
    setPackToEdit(null); // Ensure we're adding a new pack, not editing
    setIsFormOpen(true);
  };

  const handleEditPackClick = (pack) => {
    setPackToEdit(pack);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setPackToEdit(null);
  };

  const handleSavePack = (packData) => {
    if (packData.id) {
      // If the pack has an ID, we are editing an existing pack.
      setPacks(packs.map((p) => (p.id === packData.id ? packData : p)));
    } else {
      // If there's no ID, it's a new pack.
      const newPack = { ...packData, id: Date.now() }; // Create a simple unique ID
      setPacks([...packs, newPack]);
    }
    handleCloseForm(); // Close the modal after saving
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header and Add Button */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Bonus Packs
            </h1>
            <p className="text-gray-500 mt-1">
              Manage and view your available service packages.
            </p>
          </div>
          <button
            onClick={handleAddPackClick}
            className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
          >
            <PlusIcon />
            Add New Pack
          </button>
        </div>

        {/* Pack Details Table */}
        <div className="mt-8">
          <PacksTable packs={packs} onEdit={handleEditPackClick} />
        </div>

        {/* Pack Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mt-8">
          {packs.map((pack) => (
            <BonusPackCard key={pack.id} pack={pack} />
          ))}
        </div>
      </div>

      {/* Render the Form Modal, passing all necessary props */}
      <PackFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSavePack}
        packToEdit={packToEdit}
      />
    </div>
  );
};

export default BonusPackContainer;
