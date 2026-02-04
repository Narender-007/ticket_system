import { useState, useEffect, memo } from "react";
import { useFormik } from "formik";
import Input from "../lib/Input";

const ITEMS_PER_PAGE = 5;

const TicketCategories = memo(()  => {

  /* ---------------- STATE ---------------- */
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [isEdit, setIsEdit] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectCategories] = useState([]);

  // console.log("step1 categories:", categories);
  

  useEffect(() => {

    fetch("http://localhost:8000/category/", {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch tickets");
        return res.json();
      })
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  /* ---------------- FORM (HOOK SAFE) ---------------- */


  console.log("step2 categories:", categories);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: selectedCategories?.name || "",
      category_owner: selectedCategories?.category_owner || "",
    },
    onSubmit: async (values, { resetForm }) => {
      console.log("Form Values:", values, isEdit, categories);
      try {
        let response;
  
        if (isEdit && selectedCategories?.id) {
          // 🔹 UPDATE CATEGORY
          response = await fetch(
            `http://localhost:8000/category/${selectedCategories.id}`,
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
              body: JSON.stringify(values),
            }
          );
        } else {
          // 🔹 ADD CATEGORY
          response = await fetch("http://localhost:8000/category/", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(values),
          });
        }
  
        if (!response.ok) throw new Error();
        const data = await response.json();

        if (isEdit) {
          // 🔄 Update in table
          setCategories(prev =>
            prev.map(cat => (cat.id === data.id ? data : cat))
          );
        } else {
          // ➕ Add to table
          setCategories(prev => [data, ...prev]);
        }
  
        alert(isEdit ? "Category updated successfully!" : "Category added successfully!");
        resetForm();
        setOpen(false);
        setSelectCategories(null);
        setIsEdit(false);
  

  
      } catch (error) {
        console.error(error);
        alert("Operation failed. Please try again.");
      }
    },
  });
  
    

  const handleDelete = async (id) => {
    const backup = categories;
    let responses;
    setCategories(prev => prev.filter(c => c.id !== id));
    
    try {
      const responses = await fetch(`http://localhost:8000/category/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });
  
      if (!responses.ok) throw new Error();
      const data = await responses.json();
      alert("Category deleted successfully!");
      setCategories(prev => [data, ...prev]);
      setOpen(false);
      setIsEdit(false);
    } catch {
      alert("Delete failed");

    }
  };
  
    


  /* ---------------- PAGINATION ---------------- */



  const safeCategories = Array.isArray(categories) ? categories : [];

  const totalPages = Math.ceil(categories.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const pageData = safeCategories.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="bg-white p-4  shadow flex justify-between items-center">
        <h2 className="text-xl font-semibold">Ticket Categories</h2>
        <button
  onClick={() => {
    setIsEdit(false);
    setSelectCategories(null);
    setOpen(true);
  }}
>
  Add Category
</button>


        {/* <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Category
        </button> */}
      </div>

      {/* TABLE */}
      <div className="bg-white  shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">Category</th>
                <th className="p-3 text-left">Category Owner</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No categories available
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
                      {item.category_owner}
                    </td>
                    <td
                        className={`p-3 font-semibold ${
                          item.status === "active" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {item.status}
                      </td>

                    <td className="p-3 text-center space-x-3">
                    <button
                        onClick={() => {
                          setIsEdit(true);
                          setSelectCategories(item);
                          setOpen(true);
                        }}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>


                      <button
                        className="text-red-600 hover:underline"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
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

      {/* ADD CATEGORY MODAL */}
      {open && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

        <div className="bg-white w-full max-w-md rounded-lg shadow p-6">

          <div className="flex justify-between items-center mb-4">
            
            <h3 className="text-lg font-semibold">
              {isEdit ? "✏️ Update Category" : "➕ Add Category"}
            </h3>
            <button onClick={() => setOpen(false)} className="text-xl">
              ✕
            </button>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <Input
              label="Category"
              name="name"
              formik={formik}
              placeholder="Enter category"
            />

            <Input
              label="Category Owner"
              name="category_owner"
              formik={formik}
              placeholder="Enter owner"
            />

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
});

export default TicketCategories;
