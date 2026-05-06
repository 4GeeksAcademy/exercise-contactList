import React from "react";
import { Outlet } from "react-router-dom";

export const Layout = () => {
    return (
        <div className="container-fluid p-0">
            <Outlet />
        </div>
    );
};