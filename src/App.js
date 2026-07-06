import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Componentes/Header";
import Login from "./Componentes/Login";
import Footer from "./Componentes/Footer";
import Home from "./Componentes/Home";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;