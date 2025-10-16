import React, { useEffect, useState } from "react";
// import API from "../api";
import CompanyCard from "./CompanyCard";
import Filters from "./Filters";
import Pagination from "./Pagination";

const CompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [filters, setFilters] = useState({search: "", location: "", industry: ""});
  const [sortAsc, setSortAsc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 4;

  useEffect(() => {
  const dummyData = [
     { "id": 1, "name": "TechNova", "location": "Hyderabad", "industry": "Software", "employees": 120 },
    { "id": 2, "name": "EcoBuild", "location": "Bangalore", "industry": "Construction", "employees": 48 },
    { "id": 3, "name": "MediCore", "location": "Chennai", "industry": "Healthcare", "employees": 220 },
    { "id": 4, "name": "FinEdge", "location": "Mumbai", "industry": "Finance", "employees": 85 },
    { "id": 5, "name": "GreenLeaf", "location": "Bengaluru", "industry": "Agriculture", "employees": 30 },
    { "id": 6, "name": "DataCrafters", "location": "Hyderabad", "industry": "Software", "employees": 200 },
    { "id": 7, "name": "BuildSmart", "location": "Pune", "industry": "Construction", "employees": 60 },
    { "id": 8, "name": "HealthPlus", "location": "Chennai", "industry": "Healthcare", "employees": 150 },
    { "id": 9, "name": "MarketPulse", "location": "Delhi", "industry": "Marketing", "employees": 25 },
    { "id": 10, "name": "CloudWave", "location": "Bangalore", "industry": "Software", "employees": 310 },
     {
      "id": 11,
      "name": "TechMahindra",
      "location": "Hyderabad",
      "industry": "Information Technology",
      "employees": 250
    },
    {
      "id": 12,
      "name": "Industries",
      "location": "Bangalore",
      "industry": "Environmental Services",
      "employees": 120
    },
    {
      "id": 13,
      "name": "Falcon",
      "location": "Mumbai",
      "industry": "Finance & Analytics",
      "employees": 300
    },
    {
      "id": 14,
      "name": "AuroBindo",
      "location": "Chennai",
      "industry": "Healthcare & Research",
      "employees": 180
    },
    {
      "id": 15,
      "name": "UrbanNest Constructions",
      "location": "Pune",
      "industry": "Real Estate",
      "employees": 90
    }
  ];

  setCompanies(dummyData);
}, []);


  // Apply filters
  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(filters.search.toLowerCase()) &&
    (filters.location === "" || c.location === filters.location) &&
    (filters.industry === "" || c.industry === filters.industry)
  );

  // Apply sorting
  const sorted = filtered.sort((a,b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  // Apply pagination
  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((currentPage-1)*perPage, currentPage*perPage);

  return (
    <div>
      <Filters filters={filters} setFilters={setFilters} companies={companies} />
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-lg font-bold">Companies</h2>
        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="px-3 py-1 border rounded"
        >
          Sort {sortAsc ? "A→Z" : "Z→A"}
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {paginated.map(c => <CompanyCard key={c.id} company={c} />)}
      </div>
      <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default CompanyList;
