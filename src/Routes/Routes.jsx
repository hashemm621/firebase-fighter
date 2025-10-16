import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../Pages/Home/Home";
import AboutUs from "../Pages/AboutUs/AboutUs";
import Profile from "../Pages/Profile/Profile";
import Register from "../Pages/Register/Register";
import Signin from "../Pages/Signin/Signin";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/about-us", element: <AboutUs /> },
      { path: "/profile", element: <Profile /> },
      { path: "/register", element: <Register /> },
      {path: '/signin', element: <Signin/>}
    ],
  },
]);
export default router;
