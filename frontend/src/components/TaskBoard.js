import React, { useEffect, useState } from "react";
import API from "../api";

function TaskBoard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const fetchTasks = async () => {
        setLoading(true);
        setErrorMsg("");
        try {
            const { data } = await API.get("tasks/");
            setTasks(data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
            if (error.response?.status === 401) {
                setErrorMsg("Session expired or unauthorized. Please log in again.");
            } else {
                setErrorMsg("Failed to fetch tasks. Try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    const addTask = async () => {
        setErrorMsg("");
        try {
            await API.post("tasks/", { title: "New Task", status: "todo" });
            fetchTasks(); // Refresh the task list
        } catch (error) {
            console.error("Error adding task:", error);
            if (error.response?.status === 401) {
                setErrorMsg("Session expired or unauthorized. Please log in again.");
            } else {
                setErrorMsg("Failed to add task. Try again later.");
            }
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div>
            <h2>My Tasks</h2>
            {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
            <button onClick={addTask}>+ Add Task</button>
            {loading ? (
                <p>Loading tasks...</p>
            ) : (
                <div style={{ display: "flex", gap: "20px" }}>
                    {["todo", "inprogress", "done"].map((status) => (
                        <div key={status}>
                            <h3>{status.toUpperCase()}</h3>
                            {tasks
                                .filter((t) => t.status === status)
                                .map((t) => (
                                    <div
                                        key={t.id}
                                        style={{
                                            border: "1px solid black",
                                            margin: "5px",
                                            padding: "5px",
                                        }}
                                    >
                                        {t.title}
                                    </div>
                                ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TaskBoard;
