import { useFormik } from "formik";
import * as Yup from "yup";

function ChangePassword() {
    const formik = useFormik({
        initialValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
        validationSchema: Yup.object({
            currentPassword: Yup.string().required("Current password is required"),
            newPassword: Yup.string()
                .min(6, "Password must be at least 6 characters")
                .required("New password is required"),
            confirmPassword: Yup.string()
                .oneOf([Yup.ref("newPassword")], "Passwords do not match")
                .required("Confirm password is required"),
        }),
        onSubmit: (values) => {
            console.log("Change Password Data:", values);
            // API call here
            fetch(`http://localhost:8000/users/update-password/`, {
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify(values) // input body json jjj
        }).then((response) => {
                if (response.ok) {
                    alert("Password updated successfully");
                } else {
                    alert("Failed to update password");
                }
            }
            ).catch((error) => {
                console.error("Error:", error);
                alert("An error occurred while updating password");
            });
    }
    });

    return (
        <div className="flex">
            <div className="w-full bg-white rounded-lg shadow p-6 md:p-8">

                <h2 className="text-2xl font-semibold  mb-6">
                    🔒 Change Password
                </h2>

                <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Current Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Current Password
                        </label>
                        <input
                            type="password"
                            name="currentPassword"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.currentPassword}
                            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        />
                        {formik.touched.currentPassword && formik.errors.currentPassword && (
                            <p className="text-red-500 text-xs mt-1">
                                {formik.errors.currentPassword}
                            </p>
                        )}
                    </div>

                    {/* New Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            New Password
                        </label>
                        <input
                            type="password"
                            name="newPassword"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.newPassword}
                            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        />
                        {formik.touched.newPassword && formik.errors.newPassword && (
                            <p className="text-red-500 text-xs mt-1">
                                {formik.errors.newPassword}
                            </p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.confirmPassword}
                            className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
                        />
                        {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                            <p className="text-red-500 text-xs mt-1">
                                {formik.errors.confirmPassword}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <div className="md:col-span-2">
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded">
                            Update Password
                        </button>
                    </div>


                </form>
            </div>
        </div>
    );
}

export default ChangePassword;
