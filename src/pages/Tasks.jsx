
import { useState, useEffect } from "react";

import api from "../api/axios";
import Swal from "sweetalert2";

import {
    FaPlus,
    FaEdit,
    FaTrash
} from "react-icons/fa";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);

    const [title, setTitle] = useState("");
    const [categoryId, setCategoryId] = useState("");

    const [editId, setEditId] = useState(null);

    // Récupérer les tâches et les catégories
    function getData() {

        api.get("/tasks/")
            .then(response => {
                setTasks(response.data);
            })
            .catch(error => console.log(error));

        api.get("/categories/")
            .then(response => {
                setCategories(response.data);
            })
            .catch(error => console.log(error));
    }

    useEffect(() => {
        getData();
    }, []);

    // Vider le formulaire
    function resetForm() {
        setTitle("");
        setCategoryId("");
        setEditId(null);
    }

    // Ajouter ou modifier
    function saveTask(e) {

        e.preventDefault();

        const data = {
            title: title,
            category_id: categoryId ? Number(categoryId) : null
        };

        // Modifier une tâche
        if (editId !== null) {

            api.patch(`/tasks/${editId}`, data)

                .then(() => {

                    Swal.fire({
                        title: "Modification réussie !",
                        text: "La tâche a été modifiée.",
                        icon: "success"
                    });

                    resetForm();
                    getData();

                })

                .catch(error => {

                    Swal.fire({
                        title: "Erreur",
                        text: error.response?.data?.detail || "Modification impossible.",
                        icon: "error"
                    });

                });

        }

        // Ajouter une tâche
        else {

            api.post("/tasks/", data)

                .then(() => {

                    Swal.fire({
                        title: "Ajout réussi !",
                        text: "La tâche a été créée.",
                        icon: "success"
                    });

                    resetForm();
                    getData();

                })

                .catch(error => {

                    Swal.fire({
                        title: "Erreur",
                        text: error.response?.data?.detail || "Création impossible.",
                        icon: "error"
                    });

                });

        }
    }

    // Charger une tâche dans le formulaire
    function editTask(task) {

        setEditId(task.id);
        setTitle(task.title);
        setCategoryId(task.category_id || "");

    }

    // Supprimer une tâche
    function deleteTask(id) {

        Swal.fire({

            title: "Êtes-vous sûr ?",
            text: "Cette tâche sera définitivement supprimée.",
            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",

            confirmButtonText: "Oui, supprimer",
            cancelButtonText: "Annuler"

        }).then(result => {

            if (result.isConfirmed) {

                api.delete(`/tasks/${id}`)

                    .then(() => {

                        Swal.fire(
                            "Supprimé !",
                            "La tâche a été supprimée.",
                            "success"
                        );

                        getData();

                    })

                    .catch(error => {

                        Swal.fire(
                            "Erreur",
                            error.response?.data?.detail || "Suppression impossible.",
                            "error"
                        );

                    });

            }

        });
    }

    return (

        <div>

            <h1 className="text-2xl font-bold mb-6">
                Gestion des tâches
            </h1>

            {/* FORMULAIRE */}

            <div className="card bg-base-100 shadow mb-6">

                <div className="card-body">

                    <h2 className="card-title mb-3">
                        {editId !== null ? "Modifier une tâche" : "Ajouter une tâche"}
                    </h2>

                    <form onSubmit={saveTask}>

                        <div className="mb-4">

                            <label className="label">
                                <span className="label-text">Titre</span>
                            </label>

                            <input
                                type="text"
                                className="input input-bordered w-full"
                                placeholder="Titre de la tâche"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="label">
                                <span className="label-text">Catégorie</span>
                            </label>

                            <select
                                className="select select-bordered w-full"
                                value={categoryId}
                                onChange={e => setCategoryId(e.target.value)}
                            >

                                <option value="">
                                    Sans catégorie
                                </option>

                                {categories.map(category => (

                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="flex gap-2">

                            <button type="submit" className="btn btn-primary">

                                {editId !== null ? <FaEdit /> : <FaPlus />}

                                {editId !== null ? "Modifier" : "Ajouter"}

                            </button>

                            {editId !== null && (

                                <button
                                    type="button"
                                    className="btn btn-ghost"
                                    onClick={resetForm}
                                >
                                    Annuler
                                </button>

                            )}

                        </div>

                    </form>

                </div>

            </div>

            {/* TABLEAU */}

            <div className="card bg-base-100 shadow">

                <div className="card-body">

                    <h2 className="card-title mb-4">
                        Liste des tâches
                    </h2>

                    <div className="overflow-x-auto">

                        <table className="table">

                            <thead>

                                <tr>
                                    <th>ID</th>
                                    <th>Titre</th>
                                    <th>Catégorie</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {tasks.map(task => (

                                    <tr key={task.id}>

                                        <td>{task.id}</td>

                                        <td>{task.title}</td>

                                        <td>
                                            {categories.find(c => c.id === task.category_id)?.name || "Sans catégorie"}
                                        </td>

                                        <td>

                                            {task.done ? (

                                                <span className="badge badge-success">
                                                    Terminée
                                                </span>

                                            ) : (

                                                <span className="badge badge-warning">
                                                    En cours
                                                </span>

                                            )}

                                        </td>

                                        <td>

                                            <div className="flex gap-2">

                                                <button
                                                    className="btn btn-warning btn-sm"
                                                    onClick={() => editTask(task)}
                                                    title="Modifier"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    className="btn btn-error btn-sm"
                                                    onClick={() => deleteTask(task.id)}
                                                    title="Supprimer"
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        {tasks.length === 0 && (

                            <p className="text-center p-5">
                                Aucune tâche disponible.
                            </p>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Tasks;
