import React, { useState, useEffect } from "react";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

function Dashboard({ setPage }) {

    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        getEvents().then(setEvents);
        getRegistrations().then(setRegistrations);
    }, []);

    return (
        <section className="dashboard">

            <div className="welcome-banner">
                <h1>Welcome to Campus Events</h1>
                <p>
                    Manage college events and student
                    registrations from a single portal.
                </p>
            </div>

            <h2>Overview</h2>

            <div className="stats">

                <div className="stat-card">
                    <span className="stat-icon">📅</span>
                    <h3>Total Events</h3>
                    <h1>{events.length}</h1>
                </div>

                <div className="stat-card">
                    <span className="stat-icon">🎓</span>
                    <h3>Total Registrations</h3>
                    <h1>{registrations.length}</h1>
                </div>

            </div>

            <div className="quick-actions">

                <h2>Quick Actions</h2>

                <div className="action-buttons">

                    <button onClick={() => setPage("events")}>
                        + Add Event
                    </button>

                    <button onClick={() => setPage("register")}>
                        Register Student
                    </button>

                    <button onClick={() => setPage("registrations")}>
                        View Registrations
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Dashboard;