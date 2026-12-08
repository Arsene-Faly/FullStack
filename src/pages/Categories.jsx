
import { useState, useEffect } from "react";

import api from "../api/axios";
import Swal from "sweetalert2";

import {
    FaPlus,
    FaEdit,
    FaTrash
} from "react-icons/fa";

function Categories() {

    const [categories, setCategories] = useState([]);

    const [name, setName] = useState("");

    const [editId, setEditId] = useState(null);

    // Récupérer les catégories
    function getCategories() {

        api.get("/categories/")
            .then(response => {
                setCategories(response.data);
            })
            .catch(error => console.log(error));

    }

     

    // Vider le formulaire
    function resetForm() {

        setName("");
        setEditId(null);

    }

    // Ajouter ou modifier
    function saveCategory(e) {

        e.preventDefault();

        const data = {
            name: name
        };

        // Modifier
        if (editId !== null) {

            api.patch(`/categories/${editId}`, data)

                .then(() => {

                    Swal.fire(
                        "Modification réussie !",
                        "La catégorie a été modifiée.",
                        "success"
                    );

                    resetForm();
                    getCategories();

                })

                .catch(error => {

                    Swal.fire(
                        "Erreur",
                        error.response?.data?.detail || "Modification impossible.",
                        "error"
                    );

                });

        }

        // Ajouter
        else {

            api.post("/categories/", data)

                .then(() => {

                    Swal.fire(
                        "Ajout réussi !",
                        "La catégorie a été créée.",
                        "success"
                    );

                    resetForm();
                    getCategories();

                })

                .catch(error => {

                    Swal.fire(
                        "Erreur",
                        error.response?.data?.detail || "Création impossible.",
                        "error"
                    );

                });

        }

    }

    // Charger les informations dans le formulaire
    function editCategory(category) {

        setEditId(category.id);
        setName(category.name);

    }

    // Supprimer
    function deleteCategory(id) {

        Swal.fire({

            title: "Êtes-vous sûr ?",
            text: "Voulez-vous supprimer cette catégorie ?",
            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",

            confirmButtonText: "Oui, supprimer",
            cancelButtonText: "Annuler"

        }).then(result => {

            if (result.isConfirmed) {

                api.delete(`/categories/${id}`)

                    .then(() => {

                        Swal.fire(
                            "Supprimé !",
                            "La catégorie a été supprimée.",
                            "success"
                        );

                        getCategories();

                    })

                    .catch(error => {

                        Swal.fire(
                            "Erreur",
                            error.response?.data?.detail || "Suppression impossible. Vérifiez si des tâches utilisent cette catégorie.",
                            "error"
                        );

                    });

            }

        });

    }

    return (

        <div>

            <h1 className="text-2xl font-bold mb-6">
                Gestion des catégories
            </h1>

            {/* FORMULAIRE */}

            <div className="card bg-base-100 shadow mb-6">

                <div className="card-body">

                    <h2 className="card-title mb-3">
                        {editId !== null ? "Modifier une catégorie" : "Ajouter une catégorie"}
                    </h2>

                    <form onSubmit={saveCategory}>

                        <div className="mb-4">

                            <label className="label">
                                <span className="label-text">Nom de la catégorie</span>
                            </label>

                            <input
                                type="text"
                                className="input input-bordered w-full"
                                placeholder="Exemple : Travail"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                required
                            />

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
                        Liste des catégories
                    </h2>

                    <div className="overflow-x-auto">

                        <table className="table">

                            <thead>

                                <tr>
                                    <th>ID</th>
                                    <th>Nom</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {categories.map(category => (

                                    <tr key={category.id}>

                                        <td>{category.id}</td>

                                        <td>{category.name}</td>

                                        <td>

                                            <div className="flex gap-2">

                                                <button
                                                    className="btn btn-warning btn-sm"
                                                    onClick={() => editCategory(category)}
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    className="btn btn-error btn-sm"
                                                    onClick={() => deleteCategory(category.id)}
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        {categories.length === 0 && (

                            <p className="text-center p-5">
                                Aucune catégorie disponible.
                            </p>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Categories;
