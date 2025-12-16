import {
  HomeIcon,
  UserCircleIcon,
  ServerStackIcon,
  RectangleStackIcon,
  ShieldCheckIcon,
  UserPlusIcon,
  UsersIcon 
} from "@heroicons/react/24/solid";
import { Home, Profile} from "@/pages/dashboard";
import { SignIn, SignUp } from "@/pages/auth";
import CTAdminCenter from "@/pages/dashboard/OnboardEmployee.jsx";
import EmployeeAdminPage from "@/pages/dashboard/usermanagment.jsx";
import AdminLeaveManagement from "@/pages/leaverequest/AdminLeaveManagement.jsx";



const icon = {
  className: "w-5 h-5 text-inherit",
};

export const routes = [
  {
    layout: "dashboard",
    pages: [
      {
        icon: <HomeIcon {...icon} />,
        name: "dashboard",
        path: "/home",
        element: <Home />,
      },
      {
        icon: <UserCircleIcon {...icon} />,
        name: "profile",
        path: "/profile",
        element: <Profile />,
      },
      
    ],
  },
  {
    title: "auth pages",
    layout: "auth",
    pages: [
      {
        icon: <ServerStackIcon {...icon} />,
        name: "sign in",
        path: "/sign-in",
        element: <SignIn />,
      },
      {
        icon: <RectangleStackIcon {...icon} />,
        name: "sign up",
        path: "/sign-up",
        element: <SignUp />,
      },
    ],
  },
  {
    title: "CT Admin Center",
    layout: "dashboard",
    pages: [
       {
        icon: <UserPlusIcon {...icon} />,
        name: "Register Employee",
        path: "/register-employee",
        element: <CTAdminCenter />,
      },
        {
        icon: <UsersIcon  {...icon} />,
        name: "Employee Directory",
        path: "/Employee-Directory",
        element: <EmployeeAdminPage />,
      },
       {
     icon: <ShieldCheckIcon {...icon} />, // you can use lucide-react ShieldCheck
      name: "Leave Requests",  // 👈 new menu item
      path: "/leave-requests",
      element: <AdminLeaveManagement />, // your new comp
    },
    ],
  },
];

export default routes;
