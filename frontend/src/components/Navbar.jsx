import React from "react";

function Navbar({ page, setPage }) {
    const links = [
        { id: "dashboard", label: "Dashboard" },
        { id: "events", label: "Manage Events" },
        { id: "register", label: "Register Student" },
        { id: "registrations", label: "View Registrations" }
    ];

    return (
        <nav className="sidebar">
            <div className="brand">
                <h2>Campus Events</h2>
                <p>Management Portal</p>
            </div>

            <div className="nav-links">
                {links.map((link) => (
                    <button
                        key={link.id}
                        className={page === link.id ? "active" : ""}
                        onClick={() => setPage(link.id)}
                    >
                        {link.label}
                    </button>
                ))}
            </div>
        </nav>
    );
}

export default Navbar;