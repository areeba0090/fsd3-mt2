import React, { useState, useEffect } from "react";

import { getEvents } from "../services/event.service";

import { registerStudent }
    from "../services/registration.service";

function RegistrationForm() {

    const initial = {
        studentName: "",
        rollNumber: "",
        email: "",
        department: "",
        eventId: ""
    };

    const [form, setForm] = useState(initial);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        getEvents().then(setEvents);
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await registerStudent(form);
            alert("Registration successful");
            setForm(initial);
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <h2>Student Registration</h2>

            <input
                name="studentName"
                placeholder="Student Name"
                value={form.studentName}
                onChange={handleChange}
                required
            />

            <input
                name="rollNumber"
                placeholder="Roll Number"
                value={form.rollNumber}
                onChange={handleChange}
                required
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
            />

            <input
                name="department"
                placeholder="Department"
                value={form.department}
                onChange={handleChange}
                required
            />

            <select
                name="eventId"
                value={form.eventId}
                onChange={handleChange}
                required
            >
                <option value="">Select Event</option>

                {events.map((event) => (
                    <option
                        key={event._id}
                        value={event._id}
                    >
                        {event.title}
                    </option>
                ))}

            </select>

            <button type="submit">
                Register Student
            </button>

        </form>
    );
}

export default RegistrationForm;