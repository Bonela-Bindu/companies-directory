import React from "react";

const Filters = ({ filters, setFilters, companies }) => {
  const locations = [...new Set(companies.map(c => c.location))];
  const industries = [...new Set(companies.map(c => c.industry))];

  return (
    <div className="flex flex-wrap gap-4 mb-6 justify-between bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-200">
      <input
        type="text"
        placeholder="🔍 Search by name..."
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        className="flex-1 min-w-[200px] p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
      />

      <select
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
      >
        <option value="">All Locations</option>
        {locations.map((loc, i) => (
          <option key={i} value={loc}>{loc}</option>
        ))}
      </select>

      <select
        value={filters.industry}
        onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
        className="p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
      >
        <option value="">All Industries</option>
        {industries.map((ind, i) => (
          <option key={i} value={ind}>{ind}</option>
        ))}
      </select>
    </div>
  );
};

export default Filters;
