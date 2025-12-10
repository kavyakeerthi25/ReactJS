//import Crud from "./Crud";
//function App() {//return <Crud />;//}
//export default App;
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Tags/Login";
import Signup from "./Tags/SignUp";
import Dashboard from "./Tags/Dashboard";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={setLoggedIn} />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            loggedIn ? <Dashboard onLogout={setLoggedIn} /> : <Login onLogin={setLoggedIn} />
          }
        />
        <Route path="*" element={<Login onLogin={setLoggedIn} />} />
      </Routes>
    </Router>
  );
}