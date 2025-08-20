import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { getfromURL } from "../methods/get";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import BlockGame from "./pages/blockGame/blockGame";
function App() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    window.location.href = `${import.meta.env.VITE_SERVER_URL}/auth/google`;
    console.log(response);
  };
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="*"
             element={<BlockGame/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
