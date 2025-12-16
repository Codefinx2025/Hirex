"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { StatisticsCard } from "@/widgets/cards";
import { getStatisticsCardsData } from "@/data";

export default function HomeDashboard() {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [todayTimesheets, setTodayTimesheets] = useState(0);
  const [totalAssets, setTotalAssets] = useState(0);
  

useEffect(() => {
  const fetchStats = async () => {
    try {
      // Employees
      const employeesRes = await axios.get("http://localhost:5000/admin/employees/count");
      console.log("Employees API raw:", employeesRes.data);
      setTotalEmployees(employeesRes.data?.count ?? 0);

      // Timesheets
      const timesheetRes = await axios.get("http://localhost:5000/admin/timesheets/today");
      console.log("Timesheets API raw:", timesheetRes.data);
      setTodayTimesheets(timesheetRes.data?.count ?? 0);

      // Assets
      const assetsRes = await axios.get("http://localhost:5000/admin/assets/assigned/count");
      console.log("Assets API raw:", assetsRes.data);
      setTotalAssets(assetsRes.data?.total ?? 0);

    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
    }
  };

  fetchStats();
}, []);

  // Log whenever any value changes
  useEffect(() => {
    console.log("totalEmployees:", totalEmployees);
    console.log("totalAssets:", totalAssets);
    console.log("todayTimesheets:", todayTimesheets);
  }, [totalEmployees, todayTimesheets, totalAssets]);

  const statisticsCardsData = getStatisticsCardsData(
    totalEmployees,
    todayTimesheets,
    totalAssets
    
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {statisticsCardsData.map((stat, idx) => (
        <StatisticsCard key={idx} {...stat} />
      ))}
    </div>
  );
}
