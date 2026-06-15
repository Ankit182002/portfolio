import { useState, useEffect } from "react";

import AdminLayout from "../layouts/AdminLayout";
import API from "../services/api";

const ExperienceAdmin = () => {
    const [experience, setExperience] =
        useState([]);

    useEffect(() => {
        fetchExperience();
    }, []);

    const fetchExperience =
        async () => {
            const res =
                await API.get(
                    "/experience"
                );

            setExperience(
                res.data.data
            );
        };

    return (
        <AdminLayout>
            <div>
                <h1 className="text-3xl font-bold mb-8">
                    Experience
                </h1>

                <table className="w-full">
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Role</th>
                            <th>Duration</th>
                        </tr>
                    </thead>

                    <tbody>
                        {experience.map(
                            (item) => (
                                <tr
                                    key={item._id}
                                >
                                    <td>
                                        {item.company}
                                    </td>

                                    <td>
                                        {item.role}
                                    </td>

                                    <td>
                                        {item.duration}
                                    </td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
};

export default ExperienceAdmin;