import React from "react";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div className="w-1/2 bg-blue-600 flex flex-col justify-center items-center text-white p-10">
        <h1 className="text-5xl font-bold">💬 Chat App</h1>
        <p className="mt-4 text-lg text-center">
          Connect with your friends instantly.
        </p>
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex justify-center items-center bg-gray-100">
        {/* Card */}
        <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold">{title}</h1>

              <p className="text-gray-500 mt-2">{subtitle}</p>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
