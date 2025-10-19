import { Route, Routes } from "react-router-dom";
import "./App.css";
import Signup from "./pages/auth/signup";
import Login from "./pages/auth/login";
import Dashboard from "./pages/Dashboard";
import UploadPage from "./pages/Upload";
import Navbar from "./components/Navbar";
import YourReports from  "./pages/Reports"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sign-up" element={<Signup />} />
      </Routes>
      <Navbar />
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/reports" element={<YourReports />} />
      </Routes>
    </>
  );
}

export default App;
