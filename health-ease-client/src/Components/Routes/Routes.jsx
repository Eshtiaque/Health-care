import {
  createBrowserRouter,
} from "react-router";
import Main from "../../Layout/Main";
import Home from "../Home/Home";
import About from "../About/About";
import SignUp from "../SignUp/SignUp";
import SignIn from "../SignIn/SignIn";
import Dashboard from "../Dashboard/Dashboard";
import DoctorsPage from "../DoctorsPage/DoctorsPage";
import DoctorProfilePage from "../DoctorProfilePage/DoctorProfilePage";
import LiveQueuePage from "../LiveQueuePage/LiveQueuePage";
import MedicalRecordsPage from "../MedicalRecordsPage/MedicalRecordsPage";
import AdminDashboard from "../AdminDashboard/AdminDashboard";
import Guest from "../Guest/Guest";


export const router = createBrowserRouter([
  {
    path: "/",
    element:<Main/>,
  
    children: [
        {
           index: true,
           path:"/",
           element:<Home/>,
        },
        {
          path:'/about',
          element:<About/>
        } ,
        {
          path:'/dashboard',
          element:<Dashboard/>
        },
        {
          path:'/doctors',
          element:<DoctorsPage/>
        },
        {
          path:"/doctors/:id",
           element:<DoctorProfilePage />
        },
        {
          path:"/queue/:queueId",
          element:<LiveQueuePage />
        },
        {
          path:'/records',
          element:<MedicalRecordsPage/>
        },
        {
          path:"/admin/dashboard",
           element:<AdminDashboard/>
        },
        {
          path:'/guest',
          element:<Guest/>
        }
        
    ]
  },
        {
          path:'/signup',
          element:<SignUp/>
        } ,
        {
          path:'/login',
          element:<SignIn/>
        }  
]);