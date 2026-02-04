import { use, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Input from "../lib/Input";

const ITEMS_PER_PAGE = 5;

function TicketChannels() {

  /* ---------- STATE ---------- */
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [isEdit , setIsEdit] = useState(false);
  const [channels, setChannels] = useState([]);
  const [selectedChannels, setSelectedChannels] = useState([]);

//   write the get the channel details from the api and set it to the channels state using useEffect hook.
  /* ---------- EFFECTS ---------- */
  useState(() => {
    fetch("http://localhost:8000/channels/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setChannels(Array.isArray(data) ? data : []))
      .catch((error) => console.error("Error fetching channels:", error));
  }, []);


  // console.log("Channels:", channels);

  /* ---------- FORM (HOOK SAFE) ---------- */
  const formik = useFormik({

    enableReinitialize: true,
    initialValues: {
      name: selectedChannels.name || "",
      channel_owner: selectedChannels.channel_owner || "",
      
    },

    onSubmit: async (values, { resetForm }) => {
      console.log("Form Values:", values, isEdit, selectedChannels);
      let response ;
      if (isEdit && selectedChannels?.id) {
        // 🔹 UPDATE CHANNEL
        
        response = await fetch(`http://localhost:8000/channels/${selectedChannels.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            name: values.name,
            channel_owner: values.channel_owner,
          }),
        });
        if (!response.ok) {
          console.error("Failed to update channel");
          return;
        }
        else{
          console.log("Channel updated successfully");  
          alert("Channel updated successfully");
          const data = await response.json();
        setChannels(prev => prev.map(item => item.id === data.id ? data : item));
        setOpen(false);
        resetForm();
        setIsEdit(false);
        }
        
        
      }
      // 🔹 ADD CHANNEL;
      else{
        console.log("Form Values:", values, isEdit, selectedChannels);
        response = await fetch("http://localhost:8000/channels/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            name: values.name,
            channel_owner: values.channel_owner,
            service_type_id:0
          }),
        });
        if (!response.ok) {
          console.error("Failed to add channel");
          return;
        }
        const data = await response.json();
        setChannels(prev => [data, ...prev]);
        setOpen(false);
        resetForm();

      }

    },
  });

  /* ---------- DELETE CHANNEL ---------- */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this channel?")) return;
    let response;
    try {
      const response = await fetch(`http://localhost:8000/channels/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to delete channel");
      const data = await response.json();
      setChannels(prev => [data, ...prev]);
      alert("Channel deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Error deleting channel. Please try again.");
    }
  }

  /* ---------- PAGINATION ---------- */
  const totalPages = Math.ceil(channels.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const pageData = channels.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="bg-white p-4  shadow flex justify-between items-center">
        <h2 className="text-xl font-semibold">Ticket Channels</h2>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Channel
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">Channel</th>
                <th className="p-3 text-left">Channel Owner</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No channels available
                  </td>
                </tr>
              ) : (
                pageData.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-3">
                      {startIndex + index +1 }
                    </td>
                    <td className="p-3 font-medium">
                      {item.name}
                    </td>
                    <td className="p-3">
                      {item.channel_owner}
                    </td>
                    <td className={`p-3 font-semibold ${item.status == "active" ? "text-green-600" : "text-red-600"}`} >
                      
                     {item.status}
                    </td>

                    <td className="p-3 text-center space-x-3">
                      <button className="text-blue-600 hover:underline" 
                      onClick={() =>{
                      setIsEdit(true);
                      setSelectedChannels(item);
                      setOpen(true);
                      }
                      }>
                        Edit
                      </button>
                      <button className="text-red-600 hover:underline"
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

      {/* ADD CHANNEL MODAL */}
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
                label="Channel"
                name="name"
                formik={formik}
                placeholder="Enter channel name"
              />

              <Input
                label="Channel Owner"
                name="channel_owner"
                formik={formik}
                placeholder="Enter channel owner"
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
}

export default TicketChannels;
