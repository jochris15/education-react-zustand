import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

export default function BaseLayout() {
    return (
        <div className="min-h-screen nb-pattern p-4 md:p-6">
            <div className="max-w-6xl mx-auto">
                <Navbar />
                <Outlet />
            </div>
        </div>
    )
}