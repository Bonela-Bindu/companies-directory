import React, { useEffect, useState } from "react";
import API from "../api";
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
    API.get("/companies")
      .then(res => setCompanies(res.data))
      .catch(err => console.log(err));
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
