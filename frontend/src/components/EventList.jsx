import React from "react";

import { deleteEvent } from "../services/event.service";

function EventList({ events, refresh }) {

    const handleDelete = async (id) => {

        if (window.confirm("Delete this event?")) {
            try {
                await deleteEvent(id);
                refresh();
            } catch (error) {
                alert(error.message);
            }
        }
    };

    return (
        <div>
            <h2>Available Events</h2>

            {events.length === 0 && (
                <p>No events available.</p>
            )}

            {events.map((event) => (
                <div className="event-card" key={event._id}>

                    <h3>{event.title}</h3>

                    <p>{event.description}</p>

                    <p>Category: {event.category}</p>

                    <p>Venue: {event.venue}</p>

                    <p>
                        Date: {new Date(event.eventDate)
                        .toLocaleDateString()}
                    </p>

                    <p>
                        Maximum Participants:
                        {event.maxParticipants}
                    </p>

                    <button
                        className="delete"
                        onClick={() => handleDelete(event._id)}
                    >
                        Delete
                    </button>

                </div>
            ))}
        </div>
    );
}

export default EventList;