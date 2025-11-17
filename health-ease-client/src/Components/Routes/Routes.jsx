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