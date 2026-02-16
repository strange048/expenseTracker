import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Login from "./components/Login";
import Home from "./components/Home";
import Transactions from "./components/Transactions";
import expenseContext from "./components/Context";
import SignUp from "./components/SignUp";
function App() {
  const [mainList, setList] = useState([]);
  return (
    <expenseContext.Provider value={{ mainList, setList }}>
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/transactions" element={<Transactions />} />
      </Routes>
    </expenseContext.Provider>
  );
}

export default App;
