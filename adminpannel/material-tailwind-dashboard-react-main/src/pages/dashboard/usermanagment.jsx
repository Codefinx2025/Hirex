// src/pages/dashboard/usermanagment.jsx

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Pencil, Trash2 } from 'lucide-react';
import { getStatisticsCardsData } from "@/data/statistics-cards-data"; 
import { StatisticsCard } from '@/widgets/cards';


export default function EmployeeAdminPage() {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [todayTimesheets, setTodayTimesheets] = useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  



  useEffect(() => {
    // 
    const fetchEmployeesWithActivity = async () => {
      try {
        const res = await axios.get('http://localhost:5000/admin/employees');
        const employeesData = res.data;

        // For each employee, fetch lastActivity
        const updatedEmployees = await Promise.all(
          employeesData.map(async (emp) => {
            try {
              const activityRes = await axios.get(
                `http://localhost:5000/admin/employees/${emp.id}/last-activity`
              );
              return {
                ...emp,
                lastActivity: activityRes.data.lastActivity || 'N/A',
              };
            } catch (err) {
              console.error(`Failed to fetch activity for ${emp.id}`, err);
              return {
                ...emp,
                lastActivity: 'N/A',
              };
            }
          })
        );

        setEmployees(updatedEmployees);
        setTotalEmployees(updatedEmployees.length);

      // ✅ Calculate today's timesheets count
      const today = new Date().toISOString().split("T")[0];
      try {
        const timesheetRes = await axios.get(`http://localhost:5000/admin/timesheets`);
        const allTimesheets = timesheetRes.data;

        const todaysCount = allTimesheets.filter(
          (ts) => ts.date?.split("T")[0] === today
        ).length;

        setTodayTimesheets(todaysCount);
      } catch (err) {
        console.error("Error fetching timesheets:", err);
      }

      } catch (err) {
        console.error('Failed to fetch employees:', err);
      }
    };

    fetchEmployeesWithActivity();
  }, []); 
  



  // const handleDelete = async (id) => {
  //   const confirm = window.confirm("Are you sure you want to delete this employee?");
  //   if (!confirm) return;

  //   try {
  //     await axios.delete(`http://localhost:5000/admin/employees/${id}`);
  //     setEmployees((prev) => prev.filter((e) => e.id !== id));
  //   } catch (err) {
  //     console.error("Error deleting employee:", err);
  //   }
  // };

return (
<div className="p-6 flex justify-center">
    
 
  <div className="flex-1 p-6 overflow-x-hidden pl-20">
    
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
    
    {employees.map((emp) => (
      <div
        key={emp.id}
        className="
          bg-white 
          rounded-2xl 
          border border-bg-blue-900
          shadow-lg 
          hover:shadow-xl 
          transition 
          p-6
          relative
        "
      >
        {/* Header: Avatar + Name/Role */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-bg-blue-900">
            <img
              src={
                emp.profileImage
                  ? `http://localhost:5000/uploads/${emp.profileImage}`
                  : '/placeholder.png'
              }
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-bold text-gray-800 text-base">{emp.firstName} {emp.lastName}</p>
            <p className="text-sm text-bg-blue-900 font-medium">{emp.jobrole}</p>
          </div>
        </div>

        {/* Info rows */}
        <div className="text-sm text-gray-700 space-y-3 mb-4">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500 font-semibold">Date</p>
              <p>{emp.createdAt?.split('T')[0]}</p>
            </div>
            <div>
              <p className="text-gray-500 font-semibold">Last activity</p>
              <p>{emp.lastActivity ? emp.lastActivity.split('T')[0] : 'N/A'}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-500 font-semibold">Email</p>
            <p className="break-all">{emp.email}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => setSelected(emp.id)}
            title="Edit"
            className="text-purple-600 hover:text-purple-800 transition"
          >
            <Pencil size={18} />
          </button>
         <button
            onClick={() => {
              setEmployeeToDelete(emp.id);
              setShowDeleteConfirm(true);
            }}
            title="Delete"
            className="text-purple-600 hover:text-purple-800 transition"
          >
            <Trash2 size={18} />
          </button>
        </div>
        {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-black-900 mb-2 text-center">
              Confirm Deletion
            </h3>
            <p className="text-gray-700 mb-6 text-center">
              Are you sure you want to delete this employee? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-blue-900 hover:bg-blue-900 text-white px-4 py-2 rounded-lg transition"
                onClick={async () => {
                  try {
                    await axios.delete(`http://localhost:5000/admin/employees/${employeeToDelete}`);
                    setEmployees((prev) => prev.filter((e) => e.id !== employeeToDelete));
                    setShowDeleteConfirm(false);
                    setEmployeeToDelete(null);
                  } catch (err) {
                    console.error("Error deleting employee:", err);
                    alert("Failed to delete employee. Please try again.");
                  }
                }}
              >
                Yes, Delete
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg transition"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setEmployeeToDelete(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      </div>
      
    ))}

    {selected && (
      <EmployeeDetails id={selected} onClose={() => setSelected(null)} />
    )}
    </div>
    </div>
  </div>
    );
  }

  function EmployeeDetails({ id, onClose }) {


    const [details, setDetails] = useState(null);
    const [activeTab, setActiveTab] = useState('Profile');
    const [assignedAssets, setAssignedAssets] = useState([]);
    const [taskRecords, setTaskRecords] = useState([]); // NEW
    const [showConfirm, setShowConfirm] = useState(false);
    const [assetToDelete, setAssetToDelete] = useState(null);
    const [showAssignedAssetsModal, setShowAssignedAssetsModal] = useState(false);
    const [showDeleteTimesheetConfirm, setShowDeleteTimesheetConfirm] = useState(false);
    const [timesheetToDelete, setTimesheetToDelete] = useState(null);


  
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
      
      useEffect(() => {
        axios
          .get(`http://localhost:5000/admin/employees/${id}`)
          .then((res) => setDetails(res.data))
          .catch((err) => console.error(err));
      }, [id]);

      useEffect(() => {
          if (activeTab === 'Timesheet') {
          axios
            .get(`http://localhost:5000/admin/employees/${id}/tasks`)
            .then((res) => setTaskRecords(res.data))
            .catch((err) => console.error('Error fetching employee tasks:', err));
        }
      }, [activeTab, id]);

        const handleChange = (e) => {
        const { name, value } = e.target;
        setDetails(prev => ({ ...prev, [name]: value }));
      };


      const handleSave = async () => {
        try {
          await axios.put(`http://localhost:5000/admin/employees/${id}`, details);
          alert('Employee updated successfully');
          // onUpdate(); ❌ Remove if you don't need it
        } catch (err) {
          console.error("Error updating employee:", err);
          alert('Update failed');
        }
      };

      // Load assigned assets when "Assign to" tab is active
        useEffect(() => {
          if (activeTab === "Assign to") {
            axios
              .get(`http://localhost:5000/admin/employees/${id}/assets`)
              .then((res) => {
                const assetMap = {};
                res.data.forEach((item) => {
                  assetMap[item.assetName] = true;
                });
                setDetails((prev) => ({ ...prev, assets: assetMap }));
                setAssignedAssets(res.data);
              })
              .catch((err) => console.error("❌ Error fetching assigned assets:", err));
          }
        }, [activeTab, id]);


      // ✅ NEW: Toggle asset checkbox handler
      const handleAssetToggle = (assetName) => {
      setDetails((prev) => {
        const updatedAssets = {
          ...prev.assets,
          [assetName]: !prev.assets?.[assetName],
        };
          return { ...prev, assets: updatedAssets };
        });
      };



      // Toggle asset checkbox handler
      const handleAssetSave = async () => {
      const assetsToAssign = Object.keys(details.assets || {}).filter(
        (key) => details.assets[key]
      );

    try {
      await axios.post("http://localhost:5000/admin/employees/assets", {
        employeeId: details.id,
        assets: assetsToAssign,
      });

      alert("✅ Assets successfully assigned!");

      // Refresh assigned assets list and checkbox states
      const res = await axios.get(`http://localhost:5000/admin/employees/${id}/assets`);
      setAssignedAssets(res.data);

      const assetMap = {};
      res.data.forEach(item => {
        assetMap[item.assetName] = true;
      });
      setDetails(prev => ({ ...prev, assets: assetMap }));

    } catch (err) {
      console.error("❌ Error assigning assets:", err);
      alert("Failed to assign assets.");
    }
  };





  // Delete an assigned asset from table and backend
  const handleDeleteAssignedAsset = async (assetId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this asset assignment?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/admin/employees/assets/${assetId}`);

      // Remove deleted asset from assignedAssets state
      setAssignedAssets((prev) => prev.filter((asset) => asset.id !== assetId));

      // Also update the checkboxes state
      setDetails((prev) => {
        const newAssets = { ...prev.assets };
        // Find assetName by assetId (optional: cross-check)
        const deletedAsset = assignedAssets.find((a) => a.id === assetId);
        if (deletedAsset) {
          newAssets[deletedAsset.assetName] = false;
        }
        return { ...prev, assets: newAssets };
      });
    } catch (err) {
      console.error("❌ Error deleting asset assignment:", err);
    }
  };
  
  
  

  if (!details) return null;




    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-6">
        <div className="bg-white w-full max-w-6xl rounded-2xl shadow-xl flex overflow-hidden relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-xl font-bold"
          >
            &times;
          </button>


            {/* LEFT COLUMN */}
          <div className="w-1/3 border-r p-8 bg-gray-50 flex flex-col shadow-sm">
            <div className="flex flex-col items-center">
              <img
                src={
                  details.profileImage
                    ? `http://localhost:5000/uploads/${details.profileImage}`
                    : '/placeholder.png'
                }
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover mb-4 border-4 border-white shadow-md"
              />
              <h2 className="text-xl font-semibold text-gray-900">
                {details.firstName} {details.lastName}
              </h2>
              <p className="text-md text-gray-600 mb-6">
                {details.workingFor || 'West Canada Manager'}
              </p>

                  {/* ✅ Employee Code (right under job title) */}
                <p className="text-sm font-medium text-gray-500 mt-1">
                Employee ID:{" "}
                <span className="text-gray-900 font-semibold">
                  {details.id || 'N/A'}
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                  Role
                </label>
                <p className="w-full border border-gray-300 rounded-md px-4 py-2 mt-1 text-gray-800 bg-gray-100 shadow-sm">
                  {details.jobrole || 'N/A'}
                </p>
                </div>
              </div>    
            </div>
          </div>


          {/* RIGHT COLUMN */}
          <div className="w-2/3 p-6">
            {/* Tabs */}
            <div className="flex mb-6 border-b">
              {['Profile','Assign to','Timesheet'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-medium text-sm ${
                    activeTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'Profile' && (  
            <>
            <form className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <label className="text-gray-600 font-medium mb-1 block">First Name</label>
                <input name="firstName" onChange={handleChange} type="text" value={details.firstName || ""}className="w-full border rounded px-3 py-1 full h-10 "   />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Last Name</label>
                <input name="lastName" onChange={handleChange} type="text" value={details.lastName || ""} className="w-full border rounded px-3 py-1 full h-10"   />
              </div>

              <div>
                <label className="text-gray-600 font-medium mb-1 block">Employee ID</label>
                <input
                  name="id" // use the same key as in your employee object
                  onChange={handleChange} 
                  type="text" 
                  value={details.id || ""} 
                  className="w-full border rounded px-3 py-1 h-10" 
                />
              </div>

              <div>
                <label className="text-gray-600 font-medium mb-1 block">Email</label>
                <input name="email" onChange={handleChange} type="email" value={details.email || ""} className="w-full border rounded px-3 py-1 full h-10"  />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Phone</label>
                <input name="phone" onChange={handleChange} type="text" value={details.phone || ""} className="w-full border rounded px-3 py-1 full h-10"   />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">NIC</label>
                <input name="idNumber" onChange={handleChange} type="text" value={details.idNumber || ""} className="w-full border rounded px-3 py-1 full h-10"/>
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Birthday</label>
                <input name="birthday" onChange={handleChange} type="text" value={details.birthday?.split('T')[0] || ""} className="w-full border rounded px-3 py-1 full h-10" />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Gender</label>
                <input name="gender" onChange={handleChange} type="text" value={details.gender || ""} className="w-full border rounded px-3 py-1 full h-10" />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Address</label>
                <input name="address" onChange={handleChange}  type="text" value={details.address || ""} className="w-full border rounded px-3 py-1 full h-10"/>
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Country</label>
                <input name="country" onChange={handleChange} type="text" value={details.country || ""} className="w-full border rounded px-3 py-1 full h-10"  />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Emergency Name</label>
                <input name="emergencyName" onChange={handleChange} type="text" value={details.emergencyName || ""} className="w-full border rounded px-3 py-1 full h-10"/>
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Emergency Contact</label>
                <input name="emergencyContact" onChange={handleChange} type="text" value={details.emergencyContact || ""} className="w-full border rounded px-3 py-1 full h-10" />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Relationship</label>
                <input name="emergencyRelationship" onChange={handleChange} type="text" value={details.emergencyRelationship || ""} className="w-full border rounded px-3 py-1 full h-10"  />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Bank Name</label>
                <input name="bankName" onChange={handleChange} type="text" value={details.bankName || ""} className="w-full border rounded px-3 py-1 full h-10" />
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Branch</label>
                <input name="bankBranch" onChange={handleChange} type="text" value={details.bankBranch || ""} className="w-full border rounded px-3 py-1 full h-10"/>
              </div>
              <div>
                <label className="text-gray-600 font-medium mb-1 block">Account No</label>
                <input name="bankAccountNumber" onChange={handleChange} type="text" value={details.bankAccountNumber || ""} className="w-full border rounded px-3 py-1  full h-10"/>
              </div>
            </form>
            
            {/* Buttons below the form */}
            <div className="flex justify-end gap-4 mt-6">
              <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">
                Cancel
              </button>
              <button  onClick={handleSave} className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-700 transition" >
                Save chnages 
              </button>
            </div>

          </>
          )}


          {/* Tab Content */}
          {activeTab === "Assign to" && (
            <div className="space-y-6">
              {/* Assets Checkbox list */}
              <div className="bg-white rounded-lg shadow-lg p-2">
                <h2 className="text-xl font-semibold mb-4 text-emerald-700 border-b pb-2">
                  Assign Assets
                </h2>
                {!details ? (
                  <p className="text-gray-500 italic">Loading employee details...</p>
                ) : (
                  <div>
                    <p className="mb-6 text-gray-700">
                      Assigning assets for <strong>{details.email}</strong>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                      {assetList.map((asset) => (
                        <label
                          key={asset}
                          className="flex items-center space-x-3 border p-3 rounded bg-emerald-50 hover:bg-emerald-100 cursor-pointer transition"
                        >
                          <input
                            type="checkbox"
                            checked={details.assets?.[asset] || false}
                            onChange={() => handleAssetToggle(asset)}
                            className="accent-emerald-600 h-5 w-5"
                          />
                          <span className="text-gray-800 break-words">{asset}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Assigned Assets Table with Delete buttons */}
             <div className="assigned-assets-section p-4 bg-white rounded-lg shadow-md border border-gray-100">

            {/* Top right Assign button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={handleAssetSave}
                className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition"
              >
                Assign / Update Assets
              </button>
            </div>

            {/* Divider line */}
            <hr className="border-t border-gray-200 my-2" />

            {/* Header with title and view link */}
            <div className="flex items-center justify-between mt-4 mb-2 border-b pb-2">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                🧾 Assigned Assets
              </h3>
              <button
                onClick={() => setShowAssignedAssetsModal(true)}
                className="flex items-center gap-1 text-sm text-blue-900 hover:text-blue-700 font-medium underline transition"
                title="View assigned assets"
              >
                🔗 View Assigned Assets
              </button>
            </div>


            {showAssignedAssetsModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white w-full max-w-2xl rounded-lg shadow-lg p-6 relative max-h-[80vh] overflow-y-auto border border-gray-200">
                
                <div className="flex items-center justify-between mb-4 border-b pb-2">
                  <h2 className="text-xl font-bold text-gray-800">
                    🧾 Assigned Assets
                  </h2>
                  <button
                    onClick={() => setShowAssignedAssetsModal(false)}
                    className="text-gray-500 hover:text-gray-700 transition text-lg font-bold"
                    title="Close"
                  >
                    ✖
                  </button>
                </div>

                {assignedAssets.length > 0 ? (
                  <ul className="list-none space-y-2">
                    {assignedAssets.map((asset) => (
                      <li
                        key={asset.id}
                        className="flex justify-between items-center px-4 py-3 bg-gray-50 rounded-md hover:shadow transition border border-gray-200"
                      >
                        <span className="text-gray-800 font-medium">{asset.assetName}</span>
                        <button
                          onClick={() => {
                            setAssetToDelete(asset);
                            setShowConfirm(true);
                          }}
                          className="text-blue-900 hover:text-white border border-blue-900 hover:bg-blue-900 px-3 py-1 rounded-md transition font-medium"
                          title="Remove asset assignment"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center text-gray-500 py-10 text-lg">
                    🚫 No assets assigned yet.
                  </div>
                )}
              </div>
            </div>
            )}   
          </div>

            {/* Confirmation Modal */}
            {showConfirm && assetToDelete && (
              <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
                  <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    Confirm Asset Removal
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to remove <strong>{assetToDelete.assetName}</strong> from this employee?
                  </p>
                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() => {
                        setAssetToDelete(null);
                        setShowConfirm(false);
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={async () => {
                        await handleDeleteAssignedAsset(assetToDelete.id);
                        setShowConfirm(false);
                        setAssetToDelete(null);
                      }}
                      className="px-4 py-2 bg-blue-900 hover:bg-blue-900 text-white rounded"
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            )}


            </div>
          )}


            {activeTab === 'Timesheet' && (
            <div className="task-records-section p-4 bg-white rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                🕒 Timesheet Entries
              </h3>
              {taskRecords.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full table-auto border-collapse">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium border-b">Date</th>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium border-b">Clock In</th>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium border-b">Clock Out</th>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium border-b">Worked Hours</th>
                        <th className="px-4 py-2 text-left text-gray-600 font-medium border-b">Task Description</th>
                      </tr>
                    </thead>

                  <tbody>
                    {taskRecords.map((task, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-2 border-b">{task.date?.split('T')[0]}</td>
                        <td className="px-4 py-2 border-b">{task.clockIn}</td>
                        <td className="px-4 py-2 border-b">{task.clockOut}</td>
                        <td className="px-4 py-2 border-b">{task.workedHours}</td>
                        <td className="px-4 py-2 border-b max-w-xs break-words">{task.taskDescription}</td>
                        <td className="px-4 py-2 border-b text-right">
                         <button
                          onClick={() => {
                            setTimesheetToDelete(task.id);
                            setShowDeleteTimesheetConfirm(true);
                          }}
                          className="text-red-600 hover:text-red-800 transition"
                          title="Delete timesheet"
                          >
                            <Trash2 size={16} />
                          </button>

                        </td>
                      </tr>
                    ))}
                  </tbody>

                  {showDeleteTimesheetConfirm && (
                  <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                        Confirm Deletion
                      </h3>
                      <p className="text-gray-700 mb-6 text-center">
                        Are you sure you want to delete this timesheet entry? This action cannot be undone.
                      </p>
                      <div className="flex justify-center gap-4">
                        <button
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                          onClick={async () => {
                            try {
                              await axios.delete(`http://localhost:5000/admin/timesheets/${timesheetToDelete}`);
                              setTaskRecords((prev) => prev.filter((task) => task.id !== timesheetToDelete));
                              setShowDeleteTimesheetConfirm(false);
                              setTimesheetToDelete(null);
                            } catch (err) {
                              console.error("Error deleting timesheet:", err);
                              alert("Failed to delete timesheet.");
                            }
                          }}
                        >
                          Yes, Delete
                        </button>
                        <button
                          className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg transition"
                          onClick={() => {
                            setShowDeleteTimesheetConfirm(false);
                            setTimesheetToDelete(null);
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                      </div>
                    </div>
                  )}


                  </table>
                </div>
              ) : (
                <div className="text-gray-500 text-center py-10 text-lg">No timesheet records found.</div>
              )}
            </div>
          )}
          
          </div>
        </div>
      </div>
    );
    
}



function Detail({ label, value }) {
  return (
    <div>
      <p className="text-gray-400 font-medium">{label}</p>
      <p className="text-gray-800">{value || '-'}</p>
    </div>
  );
}
