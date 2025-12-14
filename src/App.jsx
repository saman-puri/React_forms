import { Routes, Route } from "react-router-dom";
import { UserProvider } from "./contexts/UserContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Layout from "./views/Layout.jsx";
import Home from "./views/Home.jsx";
import Profile from "./views/Profile.jsx";
import Login from "./views/Login.jsx";
import Logout from "./views/Logout.jsx";
import Upload from "./views/Upload.jsx";  // ← ADD THIS

const App = () => {
  return (
    <UserProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="logout" element={<Logout />} />
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="upload"
            element={
              <ProtectedRoute>
                <Upload />
              </ProtectedRoute>
            }
          />  {/* ← ADD THIS */}
        </Route>
      </Routes>
    </UserProvider>
  );
};

export default App;
