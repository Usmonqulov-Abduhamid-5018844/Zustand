import { lazy, memo } from "react";
import { useRoutes } from "react-router-dom";
import Home from "./pages/home";
import Users from "./pages/users";

const MainLayout = lazy(() => import("./pages/layout"));

const App = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "users", element: <Users /> },
      ],
    },
  ]);

  return routes;
};

export default memo(App);
