import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Balance from "./Balance";
import Withdraw from "./Withdraw";
import Deposit from "./Deposit";
import ChangePin from "./ChangePin";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/balance" element={<Balance />} />
      <Route path="/withdraw" element={<Withdraw />} />
      <Route path="/deposit" element={<Deposit />} />
      <Route path="/change-pin" element={<ChangePin />} />
    </Routes>
  );
}

export default App;
