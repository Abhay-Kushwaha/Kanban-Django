import React, { useState } from "react";
import Login from "./components/Login";
import TaskBoard from "./components/TaskBoard";
import "./App.css";

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("access"));
  return <div>{auth ? <TaskBoard /> : <Login setAuth={setAuth} />}</div>;
}

export default App;
