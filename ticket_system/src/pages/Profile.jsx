import { useFormik } from "formik";
import * as Yup from "yup";
import Input from '../lib/Input';
import AddressSection from '../lib/AddressSection';

function Profile() {
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      mobile: "",
      emergencyMobile: "",
      email: "",
      reportingManager: "",
      hodManagerEmail: "",
      hodEmail: "",
      department: "",
      designation: "",

      tempAddress: {
        hno: "",
        street: "",
        area: "",
        village: "",
        mandal: "",
        district: "",
        state: "",
        pincode: "",
      },

      permAddress: {
        hno: "",
        street: "",
        area: "",
        village: "",
        mandal: "",
        district: "",
        state: "",
        pincode: "",
      },
    },

    validationSchema: Yup.object({
      firstName: Yup.string().required("Required"),
      lastName: Yup.string().required("Required"),
      mobile: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email").required("Required"),
    }),

    onSubmit: (values) => {
      console.log("Profile Data:", values);
    },
  });

  return (
    <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6 md:p-8">
      <h2 className="text-2xl font-semibold mb-6">👤 Profile Details</h2>

      <form onSubmit={formik.handleSubmit} className="space-y-8">

        {/* BASIC INFO */}
        <section>
          <h3 className="font-semibold mb-4">Basic Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="First Name" name="firstName" formik={formik} />
            <Input label="Last Name" name="lastName" formik={formik} />
            <Input label="Mobile" name="mobile" formik={formik} />
            <Input label="Emergency Mobile" name="emergencyMobile" formik={formik} />
            <Input label="Email" name="email" type="email" formik={formik} />
            <Input label="Reporting Manager" name="reportingManager" formik={formik} />
            <Input label="HOD Reporting Manager Email" name="hodManagerEmail" formik={formik} />
            <Input label="HOD Email" name="hodEmail" formik={formik} />
            <Input label="Department" name="department" formik={formik} />
            <Input label="Designation" name="designation" formik={formik} />
          </div>
        </section>

        {/* TEMP ADDRESS */}
        <AddressSection
          title="Temporary Address"
          prefix="tempAddress"
          formik={formik}
        />

        {/* PERMANENT ADDRESS */}
        <AddressSection
          title="Permanent Address"
          prefix="permAddress"
          formik={formik}
        />

        {/* SUBMIT */}
        <div className="text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Update Profile
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;

  
    