import React, { useState } from "react";

const CompanyCard = ({ company }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      className={`bg-white p-5 rounded-2xl shadow-md border border-gray-200 
      hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300 cursor-pointer 
      hover:bg-gradient-to-br from-blue-50 to-indigo-100`}
    >
      <div className="flex justify-between items-start mb-2">
        <h2 className="text-2xl font-bold text-gray-800">{company.name}</h2>
        <span className="text-sm px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">
          {company.industry}
        </span>
      </div>

      <p className="text-gray-600 mb-1">
        <strong>📍 Location:</strong> {company.location}
      </p>

      {showDetails && (
        <div
          className="mt-3 text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200 animate-fadeIn"
        >
          <p><strong>👥 Employees:</strong> {company.employees}</p>
          <p><strong>📧 Email:</strong> info@{company.name.toLowerCase().replace(/\s+/g, "")}.com</p>
          <p><strong>🌐 Website:</strong> www.{company.name.toLowerCase().replace(/\s+/g, "")}.in</p>
          <p><strong>🕒 Founded:</strong> {2020 + company.id}</p>
        </div>
      )}

      <button
        onClick={() => setShowDetails(!showDetails)}
        className={`w-full mt-4 py-2 rounded-lg font-semibold transition-all 
        ${showDetails ? "bg-red-500 hover:bg-red-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}
      >
        {showDetails ? "Hide Details" : "View Details"}
      </button>
    </div>
  );
};

export default CompanyCard;
