import React, { useEffect, useState } from "react";
import API from "../api";

function TaskBoard() {
    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState(null);

    const fetchTasks = async () => {
        try {
            const { data } = await API.get("tasks/");
            setTasks(data);
        } catch (err) {
            setError(err.response?.data || "Error fetching tasks");
            console.error("Fetch tasks error:", err);
        }
    };

    const addTask = async () => {
        try {
            await API.post("tasks/", { title: "New Task", status: "todo" });
            fetchTasks();
        } catch (err) {
            setError(err.response?.data || "Error adding task");
            console.error("Add task error:", err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div>
            <h2>My Tasks</h2>
            {error && <p style={{ color: "red" }}>{JSON.stringify(error)}</p>}
            <button onClick={addTask}>+ Add Task</button>
            <div style={{ display: "flex", gap: "20px" }}>
                {["todo", "inprogress", "done"].map((status) => (
                    <div key={status}>
                        <h3>{status.toUpperCase()}</h3>
                        {tasks
                            .filter((t) => t.status === status)
                            .map((t) => (
                                <div
                                    key={t.id}
                                    style={{ border: "1px solid black", margin: "5px", padding: "5px" }}
                                >
                                    {t.title}
                                </div>
                            ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TaskBoard;
