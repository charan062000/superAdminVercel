import React, { useState, useEffect } from "react";


const allServicesList = [
  "AI Resumes",
  "Cover Letters",
  "AI Optimization",
  "AI Job Specific Resume",
  "LinkedIn Optimization",
  "Career Guide",
  "Mock Interview",
];


const defaultTheme = {
  gradient: "from-[#ffffff] to-[#4C95FB]/10",
  textColor: "text-[#336EE7]",
  shadow: "shadow-[1.8px_3.6px_0px_0px_#0439A6]",
  borderColor: "border-[#6ba9ff]",
  tagBg: "",
  tagText: "",
};

const PackFormModal = ({ isOpen, onClose, onSave, packToEdit }) => {
  const [formData, setFormData] = useState(null);

 
  useEffect(() => {
    if (isOpen) {
      const initialServices = allServicesList.map((name) => {
        const existingService = packToEdit?.services.find(
          (s) => s.name === name
        );
        return existingService ? { ...existingService } : { name, count: 0 };
      });

      setFormData(
        packToEdit
          ? { ...packToEdit, services: initialServices }
          : {
              name: "",
              description: "",
              actualPrice: "",
              reducedPrice: "",
              theme: defaultTheme, 
              services: initialServices,
            }
      );
    }
  }, [isOpen, packToEdit]);

  
  if (!isOpen || !formData) return null;

  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  
  const handleServiceCount = (serviceName, delta) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.name === serviceName
          ? { ...s, count: Math.max(0, s.count + delta) }
          : s
      ),
    }));
  };

  // Prepares and sends the final pack data when the form is submitted.
  const handleSubmit = (e) => {
    e.preventDefault();
    // We only save services that have a count greater than 0.
    const finalPackData = {
      ...formData,
      services: formData.services.filter((s) => s.count > 0),
    };
    onSave(finalPackData);
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl p-6 md:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          {packToEdit ? "Edit Bonus Pack" : "Create a New Bonus Pack"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Pack Name"
              value={formData.name}
              onChange={handleInputChange}
              className="p-3 border rounded-md"
              required
            />
            <input
              type="text"
              name="description"
              placeholder="Short Description"
              value={formData.description}
              onChange={handleInputChange}
              className="p-3 border rounded-md col-span-1 md:col-span-2"
              required
            />
            <input
              type="number"
              name="actualPrice"
              placeholder="Actual Price (₹)"
              value={formData.actualPrice}
              onChange={handleInputChange}
              className="p-3 border rounded-md"
              required
            />
            <input
              type="number"
              name="reducedPrice"
              placeholder="Reduced Price (₹)"
              value={formData.reducedPrice}
              onChange={handleInputChange}
              className="p-3 border rounded-md"
              required
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold my-4 text-gray-700">
              Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData.services.map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between p-3 border rounded-md bg-gray-50"
                >
                  <span className="font-medium text-gray-600">
                    {service.name}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleServiceCount(service.name, -1)}
                      className="w-7 h-7 bg-gray-200 rounded-full font-bold text-lg"
                    >
                      -
                    </button>
                    <span className="font-semibold w-6 text-center">
                      {service.count}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleServiceCount(service.name, 1)}
                      className="w-7 h-7 bg-gray-200 rounded-full font-bold text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-4 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700"
            >
              Save Pack
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PackFormModal;
