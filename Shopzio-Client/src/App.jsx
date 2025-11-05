import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminLoginPage from "./pages/Admin/AdminLoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import LoginPage from "./pages/LoginPage";
import AdminRegisterPage from "./pages/Admin/AdminRegisterPage";
import Dashboard from "./pages/Admin/Dashboard";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* // Admin Route */}
        <Route path="/admin">
          <Route path="login" element={<AdminLoginPage />} />
          <Route path="register" element={<AdminRegisterPage />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/login" element={<LoginPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
