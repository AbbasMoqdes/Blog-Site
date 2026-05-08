import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Navbar from './Components/Navbar.jsx';
import Login from './Components/Login.jsx'
import Signup from './Components/Signup.jsx';


const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>
  },
  {
    path:'/login',
    element: <><Navbar/> <Login/></>
  },
  {
    path:'/signup',
    element: <><Navbar/> <Signup/></>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)
