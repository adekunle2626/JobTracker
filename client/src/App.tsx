import "./App.css";
import { Route, Routes } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ApplicationsPage from "./pages/ApplicationsPage";
import CreateApplicationPage from "./pages/CreateApplicationPage";
import EditApplicationPage from "./pages/EditApplicationPage";
import GetApplicationPage from "./pages/GetApplicationPage";

function App() {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route
          path="/applications/create"
          element={<CreateApplicationPage />}
        />
        <Route path="/applications/:id/edit" element={<EditApplicationPage />} />
        <Route path="/applications/:id" element={<GetApplicationPage />} />
      </Route>
    </Routes>
  );
}

export default App;
