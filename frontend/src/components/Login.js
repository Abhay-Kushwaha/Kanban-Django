import React, { useState } from "react";
import API from "../api";

function Login({ setAuth }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post("token/", {
                username,
                password,
            });

            // Use consistent key names
            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);

            // Update auth state
            setAuth(true);

            // No need for redirect - React will handle it
        } catch (error) {
            alert("Login failed. Please check your credentials.");
            console.error("Login error:", error.response?.data || error.message);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    );
}

export default Login;
