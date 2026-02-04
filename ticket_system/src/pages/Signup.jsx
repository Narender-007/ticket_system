import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

function Signup() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      mobile: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("First name is required"),
      lastName: Yup.string().required("Last name is required"),
      mobile: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Enter valid mobile number")
        .required("Mobile number is required"),
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
    }),
    onSubmit: (values) => {
      console.log("Signup Data:", values);
      values = {
        "username": values.email,
        "firstname": values.firstName,
        "lastname": values.lastName,
        "mobile_number": values.mobile,
        "emergency_contact_number": "string",
        "reporting_manager": "string",
        "hod_reporting": "string",
        "hod_email": "string",
        "department": "string",
        "designation": "string",
        "address": "string",
        "house_number": "string",
        "street": "string",
        "city": "string",
        "state": "string",
        "district": "string",
        "pincode": "string",
        "mandal": "string",
        "village": "string",
        "email": values.email,
        "full_name": "string",
        "is_active": true,
        "is_superuser": false,
        "password": values.password
      }
      // API call here
      // writhe the signup logic
      fetch("http://localhost:8000/users/",

        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        }
      ).then((response) => {
        if (response.ok) {
          alert("Signup successful!");
          navigate("/login");
        } else {
          alert("Signup failed. Please try again.");
        }
      }
      )
    },
  });

  return (
    <div className="min-h-screen bg-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen shadow rounded-lg overflow-hidden">

        {/* Image Section */}
        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Signup"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Form Section */}
        <div className="flex items-center justify-center">
          <form
            onSubmit={formik.handleSubmit}
            className="w-full max-w-md bg-white p-8 rounded shadow space-y-4"
          >
            <h2 className="text-2xl font-bold text-center mb-4">
              Signup Here
            </h2>

            {/* First Name */}
            <InputField name="firstName" placeholder="First Name" formik={formik} />

            {/* Last Name */}
            <InputField name="lastName" placeholder="Last Name" formik={formik} />

            {/* Mobile */}
            <InputField name="mobile" placeholder="Mobile" formik={formik} />

            {/* Email */}
            <InputField name="email" type="email" placeholder="Email Address" formik={formik} />

            {/* Password */}
            <InputField name="password" type="password" placeholder="Password" formik={formik} />

            {/* Confirm Password */}
            <InputField
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              formik={formik}
            />

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
            >
              Register
            </button>

            {/* Login */}
            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-blue-600 hover:underline"
              >
                Login
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

/* 🔁 Reusable Input Component */
function InputField({ name, placeholder, type = "text", formik }) {
  return (
    <div>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className="w-full border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched[name] && formik.errors[name] && (
        <p className="text-red-500 text-sm mt-1">
          {formik.errors[name]}
        </p>
      )}
    </div>
  );
}

export default Signup;
