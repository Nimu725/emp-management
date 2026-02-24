import React, { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (isAuthenticated) {
    return (
      <div className="bg-white p-8 rounded shadow-md text-center">
        <h2 className="text-2xl font-bold text-green-600">
          User Logged In Successfully
        </h2>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded shadow-md w-96">
      <h2 className="text-xl font-bold text-center mb-4">
        {isLogin ? "Sign In" : "Sign Up"}
      </h2>

      <div className="flex justify-center gap-4 mb-4">
        <button
          onClick={() => setIsLogin(true)}
          className="bg-blue-500 text-white px-4 py-1 rounded"
        >
          Sign In
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className="bg-blue-500 text-white px-4 py-1 rounded"
        >
          Sign Up
        </button>
      </div>

      {isLogin ? (
        <SignIn setIsAuthenticated={setIsAuthenticated} />
      ) : (
        <SignUp setIsAuthenticated={setIsAuthenticated} />
      )}
    </div>
  );
}

export default Auth;
