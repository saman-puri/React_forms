import { useState } from "react";
import LoginForm from "../components/LoginForm.jsx";
import RegisterForm from "../components/RegisterForm.jsx";

const Login = () => {
  const [showLogin, setShowLogin] = useState(true);

  const toggleForm = () => {
    setShowLogin(!showLogin);
  };

  return (
    <>
      {showLogin ? <LoginForm /> : <RegisterForm />}
      <button onClick={toggleForm}>
        {showLogin ? "Go to Register" : "Go to Login"}
      </button>
    </>
  );
};

export default Login;
