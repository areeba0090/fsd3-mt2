const API = import.meta.env.VITE_API_URL;

export const getRegistrations = async () => {
    const res = await fetch(`${API}/registrations`);
    return res.json();
};

export const registerStudent = async (student) => {
    const res = await fetch(`${API}/registrations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    return data;
};