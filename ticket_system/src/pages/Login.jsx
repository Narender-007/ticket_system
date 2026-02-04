import '../styles/login.css'
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   const token = localStorage.getItem("token");

  //   if (token) {
  //     // If already logged in, redirect
  //     navigate("/dashboard");
  //   }
  // }, [navigate]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      console.log("Login Data:", values);
      // API call here
      // write login function code

      
      fetch("http://localhost:8000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: values.email,
          password: values.password,
        }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Invalid credentials");
          }
          return response.json();
        })
        .then((data) => {
          localStorage.setItem("token", data.access_token);
          alert("Login successful!");
          navigate("/dashboard");
        })
        .catch((error) => {
          console.error(error);
          alert("Login failed");
        })
        .finally(() => {
          setLoading(false);
        });
    },
  });

  return (
    <div className="min-h-screen bg-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen shadow rounded-lg overflow-hidden">

        {/* Image Section */}
        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Login"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Form Section */}
        <div className="flex items-center justify-center">
          <form
            onSubmit={formik.handleSubmit}
            className="w-full max-w-md bg-white p-8 rounded shadow space-y-4"
          >
            <h2 className="text-center text-2xl font-semibold mb-4">
              Login Here
            </h2>

            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
            >
              Login
            </button>

            {/* Signup */}
            <p className="text-center text-sm text-gray-500">
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="text-blue-600 hover:underline"
              >
                Signup
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
