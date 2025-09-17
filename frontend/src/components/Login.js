import React, { useState } from "react";
import API from "../api";

function Login({ setAuth }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        const { data } = await API.post("token/", { username, password });
        localStorage.setItem("token", data.access);
        setAuth(true);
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
