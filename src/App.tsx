import ContactForm from "./components/ContactForm";
import React from "react";
import { Route, Router, Routes } from "react-router-dom";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ContactForm />} />
    </Routes>
  );
};

export default App;
