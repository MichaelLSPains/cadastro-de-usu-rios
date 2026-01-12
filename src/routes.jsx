import { createBrowserRouter } from "react-router-dom";

import Home from "./Pages/Home/Index";
import ListUsers from "./Pages/ListUsers";

const router = createBrowserRouter([
    {
        path:'/',
        element: <Home />
    },
    {
        path: '/lista-de-usuarios',
        element: <ListUsers />
    }
])

export default router