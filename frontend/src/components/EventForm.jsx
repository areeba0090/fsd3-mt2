import React, { useState } from "react";

import { addEvent } from "../services/event.service";

function EventForm({ refresh }) {

    const initial = {
        title: "",
        description: "",
        category: "",
        venue: "",
        eventDate: "",
        maxParticipants: ""
    };

    const [form, setForm] = useState(initial);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addEvent(form);
            alert("Event added successfully");
            setForm(initial);
            refresh();
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <h2>Add Event</h2>

            <input
                name="title"
                placeholder="Event Title"
                value={form.title}
                onChange={handleChange}
                required
            />

            <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                required
            />

            <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
            >
                <option value="">Select Category</option>
                <option>Workshop</option>
                <option>Seminar</option>
                <option>Hackathon</option>
                <option>Competition</option>
            </select>

            <input
                name="venue"
                placeholder="Venue"
                value={form.venue}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                name="eventDate"
                value={form.eventDate}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="maxParticipants"
                placeholder="Maximum Participants"
                value={form.maxParticipants}
                onChange={handleChange}
                min="1"
                required
            />

            <button type="submit">Add Event</button>

        </form>
    );
}

export default EventForm;