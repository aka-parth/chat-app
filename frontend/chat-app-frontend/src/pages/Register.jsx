import { Link } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import AuthLayout from "../components/AuthLayout";
const Register = () => {
  return (
    <AuthLayout
      title="Create Account"
      subtitle="Create an account to start chatting"
    >
      <form className="space-y-4">
        <Input
          label="Full Name"
          id="fullname"
          type="text"
          placeholder="Enter your full name"
          required
        />

        <Input
          label="Email"
          id="email"
          type="email"
          placeholder="Enter your email"
          required
        />

        <Input
          label="Password"
          id="password"
          type="password"
          placeholder="Enter your password"
          required
        />

        <Input
          label="Confirm Password"
          id="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          required
        />

        <Button>Register</Button>
      </form>

      {/* Login Link */}
      <p className="text-center text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-blue-600 font-semibold hover:underline"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
