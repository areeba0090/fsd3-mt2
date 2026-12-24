import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";
import RegistrationForm from "./components/RegistrationForm";
import "./index.css";

function App() {
    const [page, setPage] = useState("dashboard");

    return (
        <div className="app-layout">
            <Navbar page={page} setPage={setPage} />

            <div className="content">
                <main>
                    {page === "dashboard" && <Dashboard setPage={setPage} />}
                    {page === "events" && <Events />}
                    {page === "register" && <RegistrationForm />}
                    {page === "registrations" && <Registrations />}
                </main>

                <footer>
                    AREEBA ALAM | Roll Number: 2500320100278
                </footer>
            </div>
        </div>
    );
}

export default App;