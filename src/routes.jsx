import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { Home } from "./pages/Home";
import { AddContact } from "./pages/AddContact";
import { Layout } from "./pages/Layout";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/add-contact",
                element: <AddContact />,
            },
            {
                path: "/edit-contact/:id",
                element: <AddContact />,
            }
        ],
    },
]);