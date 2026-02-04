import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Input from "../lib/Input";

const ITEMS_PER_PAGE = 5;

function TicketSubCategories() {

  /* ---------- STATE ---------- */
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [isEdit, setIsEdit] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);

  //   { subcategory: "Login Issue", category: "Bug" },
  //   { subcategory: "Payment Failure", category: "Bug" },
  //   { subcategory: "New Feature Request", category: "Feature" },
  //   { subcategory: "UI Alignment", category: "Improvement" },
  //   { subcategory: "Performance", category: "Task" },
  //   { subcategory: "Security Patch", category: "Task" },
  // ]);const [categories, setCategories] = useState([]);

    useEffect(() => {
      fetch("http://localhost:8000/category/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then(res => res.json())
        .then(data => setCategories(Array.isArray(data) ? data : []))
        .catch(err => console.error(err));
    }, []);





  useEffect(() => { 
    // Fetch categories from API
    fetch("http://localhost:8000/sub_category/", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
      })
      .then((data) => setSubCategories(data))
      .catch((err) => console.error(err));
  }, []); 


  // write the add and update sub categories api 

  /* ---------- FORM (HOOK SAFE) ---------- */
  const formik = useFormik({
    initialValues: {
      subcategory: "",
      category_id: "",
    },
    enableReinitialize: true,
    initialValues: {
      name: selectedSubCategories?.name || "",
      category_id: selectedSubCategories?.category_id || "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Sub Category is required"),
      category_id: Yup.string().required("Category is required"),
    }),

    onSubmit: async (values, { resetForm }) => {
      console.log("Form Values:", values);
      // api calls here
      try {
        let response;
        if (isEdit && selectedSubCategories?.id) {
          // 🔹 UPDATE SUB CATEGORY
          response = await fetch(
            `http://localhost:8000/sub_category/${selectedSubCategories.id}/`,
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
              body: JSON.stringify(values),
            }
          )
          
        }else {
          // 🔹 ADD SUB CATEGORY
          response = await fetch("http://localhost:8000/sub_category/", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`,
              },
              body: JSON.stringify(values),
            })
        }
        if (!response.ok) {
          throw new Error(await response.text());
        }
        const subData = await response.json();
        if (isEdit) {
          setSubCategories(prev =>
            prev.map(cat => (cat.id === subData.id ? subData : cat))
          );
        } else {
          setSubCategories(prev => [subData, ...prev]);
          
        }
        alert(isEdit ? "Category updated successfully!" : "Category added successfully!");
        resetForm();
        setOpen(false);
        setSelectedSubCategories(null);
        setIsEdit(false);
      } catch (err) {
        console.error(err);
        alert("Error adding/updating sub category");
      }
    
  }
  });

  
// write the delete api call
  const handleDelete = async (id) => {
    const backup = subCategories;
    let responses;
    setSubCategories(prev => prev.filter(c => c.id !== id));
    try {
      const responses = await fetch(`http://localhost:8000/sub_category/${id}/`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (!responses.ok) throw new Error("Failed to delete sub category");
      const data = await responses.json();
      setSubCategories(prev => [data, ...prev]);
      // setSubCategories(prev => prev.filter(sub => sub.id !== id));
      setOpen(false);
      setIsEdit(false);
      alert("Sub Category deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting sub category");
    }
  }




  const getCategoryName = (categoryId) => {
    console.log("Categories:", categories);
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.name : "-";
  }

  /* ---------- PAGINATION ---------- */
  const safeSubCategories = Array.isArray(subCategories) ? subCategories : [];
  const totalPages = Math.ceil(subCategories.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const pageData = safeSubCategories.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );


  
  return (
    <div className="max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="bg-white p-4 shadow flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Ticket Sub Categories
        </h2>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Sub Category
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white  shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">Sub Category</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No sub categories available
                  </td>
                </tr>
              ) : (
                pageData.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3">
                      {startIndex + index + 1}
                    </td>
                    <td className="p-3 font-medium">
                      {item.name}
                    </td>
                    <td className="p-3">
                      {getCategoryName(item.category_id)}
                    </td>
                    <td className={`p-3 font-semibold ${
                          item.status === "active" ? "text-green-600" : "text-red-600"
                        }`}>
                      {item.status}
                    </td>
                    <td className="p-3 text-center space-x-3">
                      <button className="text-blue-600 hover:underline"
                      
                      onClick={() => {
                        setIsEdit(true);
                        setSelectedSubCategories(item);
                        setOpen(true);
                      }}>
                        Edit
                      </button>
                      <button className="text-red-600 hover:underline" 
                      onClick={() => handleDelete(item.id)} 

                      >
                        {item.status === 'inactive' ? "" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center p-4 border-t">
          <span className="text-sm text-gray-500">
            Page {page} of {totalPages || 1}
          </span>

          <div className="space-x-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            <button
              disabled={page === totalPages || totalPages === 0}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* ADD SUB CATEGORY MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

          <div className="bg-white w-full max-w-md rounded-lg shadow p-6">

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                {isEdit ? "✏️ Update Category" : "➕ Add Sub Category"}
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="text-xl"
              >
                ✕
              </button>
            </div>


            <form onSubmit={formik.handleSubmit} className="space-y-4">
            <Input
              label="Sub Category"
              name="name"
              formik={formik}
              placeholder="Enter category"
            />

              <div>
                <label className="block text-sm font-medium mb-1">
                 Sub Category
                </label>

                <select
                  name="category_id"
                  value={formik.values.category_id}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Select Category</option>

                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>

                {formik.touched.category_id && formik.errors.category_id && (
                  <p className="text-red-500 text-sm">{formik.errors.category_id}</p>
                )}
              </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                type="submit"
                className={`px-6 py-2 rounded text-white ${
                  isEdit ? "bg-green-600" : "bg-blue-600"
                }`}
              >
                {isEdit ? "Update" : "Save"}
              </button>
            </div>
          </form>

            

          </div>
        </div>
      )}
    </div>
  );
}

export default TicketSubCategories;
