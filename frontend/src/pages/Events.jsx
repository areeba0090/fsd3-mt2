import React, { useState, useEffect } from "react";

import EventForm from "../components/EventForm";
import EventList from "../components/EventList";

import { getEvents } from "../services/event.service";

function Events() {

    const [events, setEvents] = useState([]);

    const refresh = async () => {
        const data = await getEvents();
        setEvents(data);
    };

    useEffect(() => {
        refresh();
    }, []);

    return (
        <section>
            <h1>Manage Events</h1>

            <EventForm refresh={refresh} />

            <EventList
                events={events}
                refresh={refresh}
            />
        </section>
    );
}

export default Events;