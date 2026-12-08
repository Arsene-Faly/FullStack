import { useLocation } from "react-router-dom";

function Navbar() {

    const location = useLocation();

    let title = "Dashboard";

    if (location.pathname === "/tasks") {
        title = "Gestion des tâches";
    }

    if (location.pathname === "/categories") {
        title = "Gestion des catégories";
    }

    return (
        <div className="navbar bg-base-100 shadow px-6">

            <h1 className="text-xl font-bold">
                {title}
            </h1>

        </div>
    );
}

export default Navbar;