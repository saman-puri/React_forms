import { useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { useUserContext } from "../hooks/contextHooks.js";

const Layout = () => {
  const { user, handleAutoLogin } = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <>
      <nav>
        <Link to="/">Home</Link> | 
        {!user ? (
          <>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <>
            <Link to="/upload">Upload</Link> |   {/* ← ADD THIS */}
            <Link to="/profile">Profile</Link> | 
            <Link to="/logout">Logout</Link>
          </>
        )}
      </nav>
      <Outlet />
    </>
  );
};

export default Layout;
