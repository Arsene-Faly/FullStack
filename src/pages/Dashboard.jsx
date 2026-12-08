
import { useState, useEffect } from "react";
import api from "../api/axios";

import {
    FaTasks,
    FaCheckCircle,
    FaClock,
    FaFolder
} from "react-icons/fa";

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {

        api.get("/tasks/")
            .then(response => setTasks(response.data))
            .catch(error => console.log(error));

        api.get("/categories/")
            .then(response => setCategories(response.data))
            .catch(error => console.log(error));

    }, []);

    const completed = tasks.filter(task => task.done).length;
    const pending = tasks.length - completed;

    return (
        <div>

            <h1 className="text-2xl font-bold mb-6">
                Tableau de bord
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

                <div className="card bg-base-100 shadow">
                    <div className="card-body">
                        <FaTasks className="text-3xl text-primary" />
                        <h2 className="text-lg">Total tâches</h2>
                        <p className="text-3xl font-bold">{tasks.length}</p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow">
                    <div className="card-body">
                        <FaCheckCircle className="text-3xl text-success" />
                        <h2 className="text-lg">Terminées</h2>
                        <p className="text-3xl font-bold">{completed}</p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow">
                    <div className="card-body">
                        <FaClock className="text-3xl text-warning" />
                        <h2 className="text-lg">En cours</h2>
                        <p className="text-3xl font-bold">{pending}</p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow">
                    <div className="card-body">
                        <FaFolder className="text-3xl text-info" />
                        <h2 className="text-lg">Catégories</h2>
                        <p className="text-3xl font-bold">{categories.length}</p>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
