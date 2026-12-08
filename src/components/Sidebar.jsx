import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaTasks,
    FaFolder
} from "react-icons/fa";

function Sidebar() {

    return (
        <aside className="w-64 min-h-screen bg-base-100 shadow p-5">

            <h2 className="text-2xl font-bold mb-8">
                Task Manager
            </h2>

            <ul className="menu gap-2">

                <li>
                    <NavLink to="/">
                        <FaHome />
                        Dashboard
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/tasks">
                        <FaTasks />
                        Tâches
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/categories">
                        <FaFolder />
                        Catégories
                    </NavLink>
                </li>

            </ul>

        </aside>
    );
}

export default Sidebar;