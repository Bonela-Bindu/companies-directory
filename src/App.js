import React from "react";
import CompanyList from "./components/CompanyList";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-10">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-blue-800 tracking-wide">
          🏢 Companies Directory
        </h1>
        <CompanyList />
      </div>
    </div>
  );
}

export default App;
