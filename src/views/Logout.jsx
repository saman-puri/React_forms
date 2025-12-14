import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear token from localStorage
    localStorage.removeItem("token");
    // Redirect to home
    navigate("/");
  }, [navigate]);

  return <h1>Logging out...</h1>;
};

export default Logout;
