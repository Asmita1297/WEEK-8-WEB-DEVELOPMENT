import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useInRouterContext,
} from "react-router-dom";

import { useAuth } from "./context/authContext";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Dashboard from "./pages/dashboard";

import "./App.css";

function AuthRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />

      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Login />
        }
      />

      <Route
        path="/signup"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Signup />
        }
      />

      <Route
        path="/dashboard"
        element={
          isAuthenticated
            ? <Dashboard />
            : <Navigate to="/login" replace />
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

function App() {
  const insideRouter = useInRouterContext();

  return insideRouter ? (
    <AuthRoutes />
  ) : (
    <BrowserRouter>
      <AuthRoutes />
    </BrowserRouter>
  );
}

export default App;