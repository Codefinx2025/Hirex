import React, { useState, useEffect } from 'react';
import { Search, Users } from 'lucide-react';

export const EmployeeSearch = ({ selectedEmployee, onEmployeeSelect }) => {
  const [employees, setEmployees] = useState([]);
  const [searchFilters, setSearchFilters] = useState({ query: '' });
  const [isLoading, setIsLoading] = useState(true);


  // Fetch employees from backend
useEffect(() => {
  const fetchEmployees = async () => {
    setIsLoading(true);
    try {
   const res = await fetch(
  `http://localhost:5000/api/admin/leave?query=${encodeURIComponent(searchFilters.query)}`
);

      const data = await res.json();
      const formatted = data.map(emp => ({
        id: emp.employeeId,                                     // ✅ employee id (e.g., HIREX-010)
        name: [emp.firstName, emp.lastName].filter(Boolean).join(' '),
        employee_code: emp.employeeId,                          // show the code (same as id in your schema)
        department: emp.jobrole || 'N/A',
        email: emp.email || ''
      }));

      setEmployees(formatted);
    } catch (err) {
      console.error('Failed to fetch employees:', err);
    } finally {
      setIsLoading(false);
    }
  };

  fetchEmployees();
}, [searchFilters.query]); // ✅ refetch when query changes

  const filteredEmployees = employees.filter(employee => {
    const query = searchFilters.query.toLowerCase();
    return (
      (employee.name && employee.name.toLowerCase().includes(query)) ||
      (employee.employee_code && employee.employee_code.toLowerCase().includes(query))
    );
  });


  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-5 w-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-800">Employee Search</h2>
      </div>

      <div className="mb-6">
        <label
          htmlFor="search"
          className="block text-sm font-medium text-slate-700 mb-2"
        >
          Search by Name or Employee ID
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            id="search"
            type="text"
            value={searchFilters.query}
            onChange={(e) =>
              setSearchFilters({ ...searchFilters, query: e.target.value }) // ✅ correct
            }
            placeholder="Enter name or employee code..."
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {isLoading ? (
          <div className="text-center py-8 text-slate-500">
            Loading employees...
          </div>
        ) : filteredEmployees.length === 0 ? (
          <div className="text-center py-8 text-slate-500">
            No employees found matching your criteria
          </div>
        ) : (
        filteredEmployees.map((employee, index) => (
          <div
            key={employee.id || index} // ✅ fallback to index if id is null
            onClick={() => onEmployeeSelect(employee)}
            className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
              selectedEmployee?.id === employee.id
                ? 'bg-blue-50 border-blue-200 shadow-sm'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
            }`}
          >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-slate-800">{employee.name}</h3>
                  <p className="text-sm text-slate-600">
                    Code: {employee.employee_code}
                  </p>
                  <p className="text-sm text-slate-500">{employee.department}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400">{employee.email}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
