import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";
import Root from "../Layout/Root";
import AppDetails from "../Pages/AppDetails";
import AppsCard from "../Components/AppsCard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
     errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true,
            Component: Home
        },
        {
            path: "/apps",
            Component: Apps
        },
        {
            path: "/installation",
            Component: Installation
        },
        {
          path: "/app-details/:id",
          Component: AppDetails
        }
    ]
  },
]);

export default router;           