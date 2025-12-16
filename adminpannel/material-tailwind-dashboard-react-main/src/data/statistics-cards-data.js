import {
  BanknotesIcon,
  ClipboardDocumentListIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";

export const getStatisticsCardsData = (
  totalEmployees,
  todayTimesheets,
  totalAssets 
) => [
  {
    color: "gray",
    icon: UsersIcon,
    title: "Total Employees",
    value: totalEmployees?.toString() ?? "0",
    footer: { label: "All active employees" },
  },

  {
    color: "gray",
    icon: ClipboardDocumentListIcon,
    title: "Timesheets Today",
    value: todayTimesheets?.toString() ?? "0",
    footer: { label: "Submitted today" },
  },

    {
    color: "gray",
    icon: BanknotesIcon,
    title: "Assigned Assets",
    value: totalAssets ?.toString() ?? "0",
    footer: { label: "Currently assigned assets" },
  },
];
