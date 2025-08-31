import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <h2>Intern Portal Login</h2>
      <button onClick={handleLogin}>Login as Rahul</button>
    </div>
  );
};

export default Login;
