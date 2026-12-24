import React, { useState, useEffect } from "react";

import { getRegistrations }
    from "../services/registration.service";

function Registrations() {

    const [students, setStudents] = useState([]);

    useEffect(() => {
        getRegistrations().then(setStudents);
    }, []);

    return (
        <section>

            <h1>Registered Students</h1>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Roll Number</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Event</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student._id}>

                            <td>{student.studentName}</td>
                            <td>{student.rollNumber}</td>
                            <td>{student.email}</td>
                            <td>{student.department}</td>
                            <td>{student.eventId?.title}</td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </section>
    );
}

export default Registrations;