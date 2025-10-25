import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import HomePage from "../Pages/HomePage";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import MyProfile from "../Pages/MyProfile";
import ToyDetails from "../Pages/ToyDetails";
import PrivateRoute from "../Components/PrivateRoute";
import ErrorPage from "../Components/ErrorPage";
import ForgotPassword from "../Pages/ForgotPassword";
import AllToys from "../Pages/AllToys";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: async () => {
          const res = await fetch("/data.json");
          const data = await res.json();
          return { data };
        },
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "myprofile",
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <MyProfile />,
          },
        ],
      },
      {
        path: "toys/:toyId",
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <ToyDetails />,
            loader: async ({ params }) => {
              const res = await fetch("/data.json");
              const data = await res.json();
              const toy = data.find((t) => String(t.toyId) === params.toyId);
              return { toy };
            },
          },
        ],
      },
      {
        path: "forgotpassword",
        element: <ForgotPassword />,
      },
      {
        path: "alltoys",
        element: <PrivateRoute />,
        children: [
          {
            index: true,
            element: <AllToys />,
            loader: async () => {
              const res = await fetch("/data.json");
              const data = await res.json();
              return { data };
            },
          },
        ],
      },
    ],
  },
]);

export default router;
