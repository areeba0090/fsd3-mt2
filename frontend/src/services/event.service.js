const API = import.meta.env.VITE_API_URL;

export const getEvents = async () => {
    const res = await fetch(`${API}/events`);
    return res.json();
};

export const addEvent = async (event) => {
    const res = await fetch(`${API}/events`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(event)
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    return data;
};

export const deleteEvent = async (id) => {
    const res = await fetch(`${API}/events/${id}`, {
        method: "DELETE"
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    return data;
};