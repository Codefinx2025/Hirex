import React, { useState, useEffect } from "react";
import { Shield, CheckCircle } from "lucide-react";
import { EmployeeSearch } from "./EmployeeSearch";
import { LeaveForm } from "./LeaveForm";
import { AuditLog } from "./AuditLog";

const AdminLeaveManagement = () => {
  
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [leaveData, setLeaveData] = useState(null);
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(true);
  const [isLoadingLeave, setIsLoadingLeave] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  // Load employees list
// Load employees list
const loadEmployees = async () => {
  try {
    const res = await fetch(`http://localhost:5000/api/admin/leave`); // use correct port
    if (!res.ok) throw new Error("Failed to fetch employees");

    const data = await res.json();
    // Ensure each employee has an id
const formatted = data.map(emp => ({
  id: emp.employeeId,   // Use DB numeric ID from backend
  name: [emp.firstName, emp.lastName].filter(Boolean).join(' '),
  employee_code: emp.employee_code || '',
  department: emp.jobrole || 'N/A',
  email: emp.email || ''
}));


    setEmployees(formatted);
  } catch (error) {
    console.error("Failed to load employees:", error);
  } finally {
    setIsLoadingEmployees(false);
  }
};


  // Load leave data by employee_code
  // Load leave data by DB id
const loadEmployeeLeave = async (userId) => {
  if (!userId) return;
  setIsLoadingLeave(true);
  try {
    const res = await fetch(
      `http://localhost:5000/api/admin/leave/${userId}` // ✅ DB id
    );

    if (!res.ok) throw new Error(`Failed to fetch leave data: ${res.statusText}`);

    const data = await res.json();
    setLeaveData(data);
  } catch (error) {
    console.error("Failed to load employee leave data:", error);
    setLeaveData(null);
  } finally {
    setIsLoadingLeave(false);
  }
};


  // When an employee is selected
const handleEmployeeSelect = (employee) => {
  console.log("Selected employee:", employee); // 🔹 Add this
  setSelectedEmployee(employee);

  if (employee?.id) {
    loadEmployeeLeave(employee.id); // ✅ Use DB ID
  }
};


// Save leave data
const handleSaveLeave = async (updates) => {
  if (!selectedEmployee?.id) return;
  setIsSaving(true);
  try {
    const res = await fetch(`http://localhost:5000/api/admin/leave/${selectedEmployee.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error(`Failed to update leave data: ${res.statusText}`);
    const data = await res.json();

    setLeaveData(data.leaveData); // ✅ update form with DB values
    setSuccessMessage("Leave data updated successfully.");
  } catch (error) {
    console.error(error);
  } finally {
    setIsSaving(false);
  }
};



  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Leave Management
              </h1>
              <p className="text-slate-600">Admin Panel</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-green-800">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Employee Search - Left Column */}
          <div className="lg:col-span-2">
            <EmployeeSearch
              employees={employees}
              selectedEmployee={selectedEmployee}
              onEmployeeSelect={handleEmployeeSelect}
              isLoading={isLoadingEmployees}
            />
          </div>

          {/* Leave Form and Audit Log - Right Column */}
          <div className="lg:col-span-3 space-y-6">
            {selectedEmployee ? (
              <>
                <LeaveForm
                  employee={selectedEmployee}
                  leaveData={leaveData}
                  onSave={handleSaveLeave}
                  isLoading={isLoadingLeave}
                  isSaving={isSaving}
                />
                <AuditLog employee={selectedEmployee} />
              </>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
                <div className="text-center">
                  <Shield className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-800 mb-2">
                    Select an Employee
                  </h3>
                  <p className="text-slate-600">
                    Choose an employee from the search results to manage their
                    leave allocation
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLeaveManagement;
