import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import AuthLayout from "../components/AuthLayout";
import api from "../api/axios";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const handleSubmit = async(e)=>{
e.preventDefault();
const response = await api.post("/auth/login", {
  email,
  password,
});

localStorage.setItem("token", response.data.token);

console.log("Token Saved!");
 };
  return (
    <AuthLayout title="Welcome Back" subtitle="Login to continue chatting">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          label="Email"
          id="email"
          type="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />

        <Input
          label="Password"
          id="password"
          type="password"
          placeholder="Enter your password"
          required
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        <Button>
          <span>Login</span>
        </Button>
      </form>

      {/* Register Link */}
      <p className="text-center text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-blue-600 font-semibold hover:underline"
        >
          Register
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
