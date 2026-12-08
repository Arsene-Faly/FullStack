import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Categories from "./pages/Categories";

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>

                <Route index element={<Dashboard />} />

                <Route path="tasks" element={<Tasks />} />

                <Route path="categories" element={<Categories />} />

            </Route>
        </Routes>
    );
}

export default App;