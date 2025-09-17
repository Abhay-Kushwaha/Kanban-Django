import React, { useState } from "react";
import Login from "./components/Login";
import TaskBoard from "./components/TaskBoard";

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("token"));
  return <div>{auth ? <TaskBoard /> : <Login setAuth={setAuth} />}</div>;
}

export default App;
