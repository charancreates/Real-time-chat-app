// import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
// import "./App.css";
import Register from "./Components/Register";
import { Home } from "./Components/Home";
import { Login } from "./Components/Login";
import { Chat } from "./Components/Chat";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <>
      <Routes>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
