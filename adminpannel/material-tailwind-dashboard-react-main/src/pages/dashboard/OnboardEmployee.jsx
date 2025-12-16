import { useState, useEffect } from "react";
import axios from "axios";

const assetList = [
  "WIFI",
  "Laptop",
  "2 Monitors PP",
  "Keyboard",
  "Mouse",
  "AA Battery Mouse",
  "Mouse pad",
  "3 HDMI Cables PP",
  "1 Type C to HDMI Converter",
];

export default function CTAdminCenter() {
  const [showPassword, setShowPassword] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ email: "", password: "", job: "", id: "" });
  const [selectedAssets, setSelectedAssets] = useState({});
  const [isRegistering, setIsRegistering] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/employees");
      const employeesWithAssets = res.data.map(emp => ({
        ...emp,
        assets: emp.assets || {},
      }));
      setEmployees(employeesWithAssets);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  const handleAssetCheckbox = (asset) => {
    setSelectedAssets(prev => ({
      ...prev,
      [asset]: !prev[asset],
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password || !form.job) {
      alert("Please fill in all fields.");
      return;
    }

    const assignedAssets = Object.keys(selectedAssets).filter(key => selectedAssets[key]);
    if (assignedAssets.length === 0) {
      alert("Please assign at least one asset before registering.");
      return;
    }

    try {
      setIsRegistering(true);

      // 1. Create the employee with optional ID
      const res = await axios.post("http://localhost:5000/api/employees", form);
      const newEmployeeId = res.data.id;

      // 2. Assign assets
      await axios.post("http://localhost:5000/api/employees/assets", {
        employeeId: newEmployeeId,
        assets: assignedAssets,
      });

      // 3. Add to employee list
      const newEmployee = {
        id: newEmployeeId,
        email: form.email,
        job: form.job,
        assets: selectedAssets,
      };
      setEmployees(prev => [...prev, newEmployee]);

      // Reset form and asset checkboxes
      setForm({ email: "", password: "", job: "", id: "" });
      setSelectedAssets({});
      alert("✅ Employee registered successfully!");
    } catch (err) {
      console.error("❌ Registration failed:", err);
      alert(err.response?.data?.error || "Something went wrong.");
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Sidebar - Employee List */}
        <div className="md:w-1/3 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-emerald-700 border-b pb-2">
            Employees
          </h2>
          {employees.length === 0 ? (
            <p className="text-gray-500 italic">No employees yet.</p>
          ) : (
           <ul className="space-y-2">
              {employees.map(emp => (
                <li
                  key={emp.id}
                  onClick={() => {
                    setSelectedEmployee(emp);
                    setSelectedAssets(emp.assets || {});
                  }}
                  className={`cursor-pointer p-3 rounded border ${
                    selectedEmployee?.id === emp.id
                      ? "bg-emerald-100 border-emerald-400"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800">{emp.email}</span>
                    <span className="text-sm text-gray-500">{emp.job}</span>
                    {emp.id && (
                      <span className="text-xs text-emerald-600">
                        ID: {emp.id}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white rounded-lg shadow-lg p-6 space-y-8">
          <h2 className="text-xl font-semibold mb-6 text-emerald-700 border-b pb-2">
            Register New Employee
          </h2>
          <form onSubmit={handleRegister} className="space-y-6">

            {/* ID Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Employee ID (optional)
              </label>
              <input
                type="text"
                value={form.id}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
                className="w-full px-4 py-4 text-lg border rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. HRX25-001"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-4 text-lg border rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-4 text-lg border rounded focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-12"
                placeholder="••••••••"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-11 cursor-pointer text-gray-500 hover:text-emerald-600"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M1 1l22 22M17.94 17.94A10.05 10.05 0 0 1 12 20c-5.52 0-10-4.48-10-10 0-2.37.84-4.54 2.24-6.26M9.88 9.88A3 3 0 0 1 14.12 14.12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M1.5 12s4-7.5 10.5-7.5S22.5 12 22.5 12s-4 7.5-10.5 7.5S1.5 12 1.5 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Job
              </label>
              <input
                type="text"
                value={form.job}
                onChange={(e) => setForm({ ...form, job: e.target.value })}
                className="w-full px-4 py-4 text-lg border rounded focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. Manager"
                required
              />
            </div>

            {/* Asset Selection */}
            <div>
              <h3 className="text-lg font-semibold text-emerald-700 mt-6 mb-4">
                Assign Assets
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {assetList.map(asset => (
                  <label
                    key={asset}
                    className="flex items-center space-x-3 border p-3 rounded bg-emerald-50 hover:bg-emerald-100 cursor-pointer transition"
                  >
                    <input
                      type="checkbox"
                      checked={!!selectedAssets[asset]}
                      onChange={() => handleAssetCheckbox(asset)}
                      className="accent-emerald-600 h-5 w-5"
                    />
                    <span className="text-gray-800">{asset}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isRegistering}
              className="w-full bg-gradient-to-b from-gray-900 to-black text-white py-4 text-lg rounded shadow-lg hover:from-black hover:to-gray-800 transition mt-6"
            >
              {isRegistering ? "Registering..." : "Register Employee"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
// ======================= ADMIN CONTROLLER SNIPPETS =======================